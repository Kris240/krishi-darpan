import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify
from flask_cors import CORS

# ---------- Configuration ----------
SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))

# Set these in your environment for safety:
MY_EMAIL = "krishsingh.genaibu@gmail.com"  # e.g. "your_email@gmail.com"
MY_APP_PASSWORD = "etgh ezoj jnqu swvt"    # e.g. Gmail App Password

if not MY_EMAIL or not MY_APP_PASSWORD:
    # We'll still let the app start but sending will fail and return an error.
    print("WARNING: MY_EMAIL and/or MY_APP_PASSWORD are not set in environment variables.")

# ---------- Flask app ----------
app = Flask(__name__)
CORS(app)  # enable CORS if you want to call from browser-based frontends

@app.route("/", methods=["GET"])
def index():
    return jsonify({"status": "ok", "message": "Mail-sender API running"}), 200

@app.route("/send", methods=["POST"])
def send_message():
    """
    POST /send
    JSON body:
      {
        "message": "User message text",      # required
        "user_email": "optional@domain.com", # optional
        "user_name": "User Full Name",       # optional
        "user_phone": "+1234567890"          # optional
      }
    """
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request must be JSON"}), 400

    # Debug: Print received data
    print(f"DEBUG: Received data: {data}")
    
    user_message = (data.get("message") or "").strip()
    user_email = (data.get("user_email") or "").strip()
    user_name = (data.get("user_name") or "").strip()
    user_phone = (data.get("user_phone") or "").strip()
    timestamp = (data.get("timestamp") or "").strip()
    app_version = (data.get("app_version") or "").strip()
    
    # Debug: Print extracted user data
    print(f"DEBUG: Extracted - Name: '{user_name}', Email: '{user_email}', Phone: '{user_phone}', Message: '{user_message}'")

    if not user_message:
        return jsonify({"error": "Field 'message' is required and must be non-empty."}), 400

    # Build email
    subject = "New User Query - Krishi Darpan App"
    msg = MIMEMultipart()
    msg["From"] = MY_EMAIL if MY_EMAIL else "no-reply"
    msg["To"] = MY_EMAIL if MY_EMAIL else "no-reply"
    msg["Subject"] = subject

    # Build detailed email body with user information
    body_lines = ["NEW USER QUERY FROM KRISHI DARPAN APP", "=" * 50, ""]
    
    # User Details Section
    body_lines.append("USER DETAILS:")
    has_name = user_name and user_name.strip() and user_name != ""
    has_email = user_email and user_email.strip() and user_email != ""
    has_phone = user_phone and user_phone.strip() and user_phone != ""
    
    if has_name:
        body_lines.append(f"Name: {user_name}")
    
    if has_email:
        body_lines.append(f"Email: {user_email}")
    
    if has_phone:
        body_lines.append(f"Phone: {user_phone}")
    
    # Add appropriate note based on what info was provided
    if not has_name and not has_email and not has_phone:
        body_lines.append("⚠️ Anonymous user (no contact details provided)")
        body_lines.append("Note: User may not have logged in or completed profile setup")
    elif has_name or has_phone:
        # User provided some info but not email
        if not has_email:
            body_lines.append("")
            body_lines.append("ℹ️ Note: Email not provided by user during login")
            body_lines.append("   User can add email in profile settings for follow-up")
    
    # Add technical details
    body_lines.append("")
    body_lines.append("TECHNICAL INFO:")
    if timestamp:
        body_lines.append(f"Timestamp: {timestamp}")
    if app_version:
        body_lines.append(f"App Version: {app_version}")
    
    body_lines.extend(["", "=" * 50, "", "USER MESSAGE:", user_message, "", "=" * 50])
    body = "\n".join(body_lines)

    msg.attach(MIMEText(body, "plain"))

    # Try sending email
    try:
        if not MY_EMAIL or not MY_APP_PASSWORD:
            raise RuntimeError("Server email credentials not configured (MY_EMAIL / MY_APP_PASSWORD)")

        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=20)
        server.ehlo()
        server.starttls()
        server.ehlo()
        server.login(MY_EMAIL, MY_APP_PASSWORD)
        server.sendmail(MY_EMAIL, MY_EMAIL, msg.as_string())
        server.quit()

        return jsonify({"status": "sent", "detail": "Message delivered to recipient inbox"}), 200

    except Exception as e:
        # Do not leak sensitive info in production logs/responses.
        print("Error sending mail:", repr(e))
        return jsonify({"error": "failed_to_send", "detail": str(e)}), 500

if __name__ == "__main__":
    # Run on port 5003 as requested
    app.run(host="0.0.0.0", port=5003, debug=False)
