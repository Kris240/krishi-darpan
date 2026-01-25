"""
Flask API for Pest Classification
=================================

This Flask API provides endpoints for pest classification using the trained pests_model.keras.
It's designed to be used by React Native mobile applications.

Endpoints:
- POST /api/classify - Classify a single pest image
- GET /api/health - Health check
- GET /api/model-info - Get model information
- GET /api/pest-info/<pest_name> - Get specific pest information
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
import json
import base64
import io
from PIL import Image
import logging
import os
from datetime import datetime

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for React Native requests

# Global variables
model = None
pest_data = {}
class_names = []

def load_model_and_data():
    """Load the pest classification model and data"""
    global model, pest_data, class_names
    
    try:
        logger.info("Loading pest classification model...")
        
        # Load Keras model
        model_path = "pests_model.keras"
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found: {model_path}")
        
        model = tf.keras.models.load_model(model_path)
        logger.info(f"✅ Model loaded successfully! Input shape: {model.input_shape}")
        
        # Load pest data
        pest_data_path = "pestANDpesticides.json"
        if not os.path.exists(pest_data_path):
            raise FileNotFoundError(f"Pest data file not found: {pest_data_path}")
        
        with open(pest_data_path, 'r', encoding='utf-8') as f:
            pest_list = json.load(f)
        
        # Convert list format to dictionary and extract class names
        for pest_obj in pest_list:
            pest_name = pest_obj.get("Pest Name", "")
            pesticides_str = pest_obj.get("Most Commonly Used Pesticides", "")
            
            if pest_name:
                class_names.append(pest_name)
                # Split pesticides by comma and clean up
                pesticides_list = [p.strip() for p in pesticides_str.split(",") if p.strip()]
                pest_data[pest_name] = {
                    "name": pest_name,
                    "pesticides": pesticides_list if pesticides_list else ["Consult agricultural expert"],
                    "description": f"Agricultural pest: {pest_name}"
                }
        
        logger.info(f"✅ Loaded data for {len(class_names)} pest classes")
        
        return True
        
    except Exception as e:
        logger.error(f"❌ Failed to load model or data: {e}")
        return False

def preprocess_image(image):
    """
    Preprocess image for the pest classification model
    Args:
        image: PIL Image object
    Returns:
        preprocessed_image: numpy array ready for model prediction
    """
    try:
        # Resize image to 224x224 (model input size)
        image = image.convert('RGB')
        image = image.resize((224, 224), Image.Resampling.LANCZOS)
        
        # Convert to numpy array
        image_array = np.array(image)
        
        # Add batch dimension and convert to float32
        image_array = np.expand_dims(image_array, axis=0).astype(np.float32)
        
        # Apply MobileNetV2 preprocessing (scale to [-1, 1])
        preprocessed_image = tf.keras.applications.mobilenet_v2.preprocess_input(image_array)
        
        return preprocessed_image
        
    except Exception as e:
        logger.error(f"Image preprocessing error: {e}")
        raise ValueError(f"Failed to preprocess image: {str(e)}")

def process_predictions(predictions, top_k=5):
    """
    Process model predictions into user-friendly format
    Args:
        predictions: model output probabilities
        top_k: number of top predictions to return
    Returns:
        processed_results: list of prediction dictionaries
    """
    try:
        # Get probabilities
        probabilities = predictions[0]  # Remove batch dimension
        
        # Get top K predictions
        top_indices = np.argsort(probabilities)[::-1][:top_k]
        
        results = []
        for i, idx in enumerate(top_indices):
            if idx < len(class_names):
                pest_name = class_names[idx]
                confidence = float(probabilities[idx]) * 100
                
                pest_info = pest_data.get(pest_name, {})
                
                result = {
                    "rank": i + 1,
                    "pest_name": pest_name,
                    "confidence": round(confidence, 2),
                    "probability": float(probabilities[idx]),
                    "pesticides": pest_info.get("pesticides", ["Consult agricultural expert"]),
                    "description": pest_info.get("description", "")
                }
                results.append(result)
        
        return results
        
    except Exception as e:
        logger.error(f"Prediction processing error: {e}")
        raise ValueError(f"Failed to process predictions: {str(e)}")

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    try:
        model_status = "loaded" if model is not None else "not_loaded"
        data_status = "loaded" if len(class_names) > 0 else "not_loaded"
        
        return jsonify({
            "status": "healthy",
            "timestamp": datetime.now().isoformat(),
            "model_status": model_status,
            "data_status": data_status,
            "total_classes": len(class_names),
            "version": "1.0.0"
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }), 500

@app.route('/api/model-info', methods=['GET'])
def get_model_info():
    """Get model information"""
    try:
        if model is None:
            return jsonify({"error": "Model not loaded"}), 500
        
        return jsonify({
            "model_type": "MobileNetV2 + Dense layers",
            "input_shape": list(model.input_shape),
            "output_shape": list(model.output_shape),
            "total_classes": len(class_names),
            "model_size": "25.35 MB",
            "framework": "TensorFlow/Keras",
            "preprocessing": "MobileNetV2 preprocessing (scale to [-1, 1])",
            "classes": class_names[:10] if len(class_names) > 10 else class_names,
            "total_parameters": model.count_params() if hasattr(model, 'count_params') else "Unknown"
        })
    except Exception as e:
        logger.error(f"Model info error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/pest-info/<pest_name>', methods=['GET'])
def get_pest_info(pest_name):
    """Get information about a specific pest"""
    try:
        if pest_name in pest_data:
            return jsonify({
                "pest_name": pest_name,
                "pesticides": pest_data[pest_name]["pesticides"],
                "description": pest_data[pest_name]["description"],
                "found": True
            })
        else:
            return jsonify({
                "pest_name": pest_name,
                "found": False,
                "message": "Pest not found in database"
            }), 404
            
    except Exception as e:
        logger.error(f"Pest info error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/classify', methods=['POST'])
def classify_pest():
    """
    Classify pest from uploaded image
    Accepts: multipart/form-data with 'image' file or JSON with base64 'image' data
    Returns: JSON with classification results
    """
    try:
        if model is None:
            return jsonify({
                "success": False,
                "error": "Model not loaded. Please contact support."
            }), 500
        
        image = None
        
        # Handle file upload (multipart/form-data)
        if 'image' in request.files:
            file = request.files['image']
            if file.filename == '':
                return jsonify({
                    "success": False,
                    "error": "No file selected"
                }), 400
            
            try:
                image = Image.open(file.stream)
            except Exception as e:
                return jsonify({
                    "success": False,
                    "error": f"Invalid image file: {str(e)}"
                }), 400
        
        # Handle base64 image data (JSON)
        elif request.is_json:
            data = request.get_json()
            if 'image' not in data:
                return jsonify({
                    "success": False,
                    "error": "No image data provided. Include 'image' field with base64 data."
                }), 400
            
            try:
                # Decode base64 image
                image_data = base64.b64decode(data['image'])
                image = Image.open(io.BytesIO(image_data))
            except Exception as e:
                return jsonify({
                    "success": False,
                    "error": f"Invalid base64 image data: {str(e)}"
                }), 400
        
        else:
            return jsonify({
                "success": False,
                "error": "No image provided. Use multipart/form-data with 'image' file or JSON with base64 'image' data."
            }), 400
        
        # Preprocess image
        try:
            preprocessed_image = preprocess_image(image)
        except ValueError as e:
            return jsonify({
                "success": False,
                "error": str(e)
            }), 400
        
        # Run prediction
        start_time = datetime.now()
        predictions = model.predict(preprocessed_image, verbose=0)
        inference_time = (datetime.now() - start_time).total_seconds() * 1000
        
        # Process results
        try:
            results = process_predictions(predictions, top_k=5)
        except ValueError as e:
            return jsonify({
                "success": False,
                "error": str(e)
            }), 500
        
        # Return successful response
        return jsonify({
            "success": True,
            "predictions": results,
            "inference_time_ms": round(inference_time, 2),
            "timestamp": datetime.now().isoformat(),
            "model_version": "1.0.0"
        })
        
    except Exception as e:
        logger.error(f"Classification error: {e}")
        return jsonify({
            "success": False,
            "error": f"Internal server error: {str(e)}"
        }), 500

@app.route('/api/classify-batch', methods=['POST'])
def classify_batch():
    """
    Classify multiple pest images in batch
    Accepts: JSON with array of base64 image data
    Returns: JSON with array of classification results
    """
    try:
        if model is None:
            return jsonify({
                "success": False,
                "error": "Model not loaded"
            }), 500
        
        if not request.is_json:
            return jsonify({
                "success": False,
                "error": "Content-Type must be application/json"
            }), 400
        
        data = request.get_json()
        if 'images' not in data or not isinstance(data['images'], list):
            return jsonify({
                "success": False,
                "error": "Provide 'images' array with base64 image data"
            }), 400
        
        if len(data['images']) > 10:  # Limit batch size
            return jsonify({
                "success": False,
                "error": "Maximum 10 images allowed per batch request"
            }), 400
        
        results = []
        start_time = datetime.now()
        
        for i, image_data in enumerate(data['images']):
            try:
                # Decode and preprocess image
                image_bytes = base64.b64decode(image_data)
                image = Image.open(io.BytesIO(image_bytes))
                preprocessed_image = preprocess_image(image)
                
                # Run prediction
                predictions = model.predict(preprocessed_image, verbose=0)
                processed_results = process_predictions(predictions, top_k=5)
                
                results.append({
                    "image_index": i,
                    "success": True,
                    "predictions": processed_results
                })
                
            except Exception as e:
                results.append({
                    "image_index": i,
                    "success": False,
                    "error": str(e)
                })
        
        total_time = (datetime.now() - start_time).total_seconds() * 1000
        
        return jsonify({
            "success": True,
            "results": results,
            "total_images": len(data['images']),
            "successful_predictions": sum(1 for r in results if r['success']),
            "total_time_ms": round(total_time, 2),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Batch classification error: {e}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "success": False,
        "error": "Endpoint not found",
        "available_endpoints": [
            "GET /api/health",
            "GET /api/model-info", 
            "GET /api/pest-info/<pest_name>",
            "POST /api/classify",
            "POST /api/classify-batch"
        ]
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        "success": False,
        "error": "Internal server error",
        "timestamp": datetime.now().isoformat()
    }), 500

if __name__ == '__main__':
    # Load model and data on startup
    logger.info("🚀 Starting Pest Classification API...")
    
    if load_model_and_data():
        logger.info("✅ Model and data loaded successfully!")
        logger.info("🌐 Starting Flask server...")
        
        # Run Flask app
        app.run(
            host='0.0.0.0',  # Allow connections from any IP
            port=5002,       # Changed from 5000 to avoid conflicts
            debug=False,     # Set to False in production
            threaded=True    # Handle multiple requests
        )
    else:
        logger.error("❌ Failed to start server due to model loading error")
        exit(1)