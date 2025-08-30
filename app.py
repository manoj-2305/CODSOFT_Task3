from flask import Flask, request, jsonify, render_template
import os
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
import torch

app = Flask(__name__)

# Load the BLIP model and processor
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

# Ensure the uploads directory exists within the image_captioning folder
uploads_dir = os.path.join(os.path.dirname(__file__), 'static', 'uploads')
os.makedirs(uploads_dir, exist_ok=True)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_image():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    file_path = os.path.join(uploads_dir, file.filename)
    file.save(file_path)
    return jsonify({'filename': file.filename}), 200

@app.route('/predict', methods=['POST'])
def predict():
    if 'filename' not in request.json:
        return jsonify({'error': 'No filename provided'}), 400
    file_path = os.path.join(uploads_dir, request.json['filename'])
    if not os.path.exists(file_path):
        return jsonify({'error': 'File not found'}), 404

    try:
        # Load and process the image using PIL
        image = Image.open(file_path).convert('RGB')
        
        # Process the image with BLIP
        inputs = processor(image, return_tensors="pt")
        out = model.generate(**inputs)
        caption = processor.decode(out[0], skip_special_tokens=True)
        
        return jsonify({'caption': caption}), 200
        
    except Exception as e:
        return jsonify({'error': f'Error processing image: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True)
