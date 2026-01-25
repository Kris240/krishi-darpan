# server.py
import os
import time
import tempfile
import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
import whisper

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("whisper-server")

# Choose model size via env var MODEL_SIZE (tiny, base, small, medium, large)
MODEL_SIZE = "small"  # Force use of 'small' model

log.info(f"Loading Whisper model: {MODEL_SIZE} (this may take a bit on first run)")
model = whisper.load_model(MODEL_SIZE)  # loads into memory

app = Flask(__name__)
CORS(app)

@app.route("/transcribe", methods=["POST"])
def transcribe():
    t0 = time.time()
    if "file" not in request.files:
        return jsonify({"error": "no file uploaded"}), 400

    uploaded = request.files["file"]
    if uploaded.filename == "":
        return jsonify({"error": "empty filename"}), 400

    # Save to temp file (accept any audio format, let Whisper/ffmpeg auto-detect)
    ext = os.path.splitext(uploaded.filename)[1].lower()
    with tempfile.NamedTemporaryFile(suffix=ext or ".wav", delete=False) as tf:
        tmp_path = tf.name
        uploaded.save(tmp_path)

    try:
        t_load = time.time()
        result = model.transcribe(tmp_path, fp16=False)
        text = result.get("text", "").strip()
        t_done = time.time()

        timings = {
            "total_s": round(t_done - t0, 3),
            "load_and_transcribe_s": round(t_done - t_load, 3)
        }

        log.info("Transcribed: %s | timings: %s", text, timings)
        return jsonify({"text": text, "timings": timings})
    except Exception as e:
        log.exception("Transcription failed")
        return jsonify({"error": "transcription_failed", "details": str(e)}), 500
    finally:
        try:
            os.remove(tmp_path)
        except Exception:
            pass

if __name__ == "__main__":
    # For development. For production use gunicorn or a proper WSGI server.
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5005)), debug=False)