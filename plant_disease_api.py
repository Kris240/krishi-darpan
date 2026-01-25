from flask import Flask, request, jsonify
from werkzeug.utils import secure_filename
import os
import numpy as np
import json
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads/'
app.config['ALLOWED_EXTENSIONS'] = {'png', 'jpg', 'jpeg'}

MODEL_PATH = 'plant_model.h5'
CLASS_NAMES_PATH = 'class_names.json'
with open(CLASS_NAMES_PATH, 'r') as f:
    class_names = json.load(f)
model = load_model(MODEL_PATH)

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        # Preprocess image
        img = image.load_img(filepath, target_size=(224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0
        # Predict
        preds = model.predict(img_array)
        pred_class = np.argmax(preds, axis=1)[0]
        class_name = class_names.get(str(pred_class), f'Class {pred_class}')
        return jsonify({
            'predicted_class': int(pred_class),
            'class_name': class_name,
            'confidence': float(np.max(preds))
        })
    else:
        return jsonify({'error': 'Invalid file type'}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5006, debug=False)
