# AI Image Captioning - Internship Project

A sophisticated web application that uses artificial intelligence to generate descriptive captions for uploaded images. Built with Flask and powered by the BLIP (Bootstrapping Language-Image Pre-training) model from Salesforce.

## 🖼️ Features

### 🤖 Advanced AI Capabilities
- **BLIP Model Integration**: Uses Salesforce's state-of-the-art BLIP model for accurate image captioning
- **Computer Vision**: Advanced image analysis and object recognition
- **Natural Language Processing**: Generates human-like descriptive captions
- **Multi-format Support**: Handles various image types and formats

### 🎨 User Experience
- **Modern Interface**: Clean, professional design with intuitive navigation
- **Real-time Processing**: Instant caption generation with loading indicators
- **Image Preview**: Live preview of uploaded images before processing
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### 📊 History & Management
- **Caption History**: Persistent storage of generated captions using localStorage
- **Searchable Archive**: Browse through past captions with timestamps
- **Export Options**: Save captions for future reference
- **Clear History**: Option to reset the caption history

### 🔧 Technical Features
- **File Upload Handling**: Secure image upload and storage
- **Error Handling**: Robust error management with user-friendly messages
- **Progress Indicators**: Visual feedback during processing
- **Local Storage**: Client-side data persistence

## 🛠️ Technology Stack

### Backend
- **Python 3.x**: Core programming language
- **Flask**: Lightweight web framework
- **Transformers**: Hugging Face library for AI models
- **BLIP Model**: Salesforce's Bootstrapping Language-Image Pre-training
- **PIL/Pillow**: Image processing library
- **PyTorch**: Deep learning framework

### Frontend
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and responsive design
- **JavaScript (ES6+)**: Dynamic functionality and API interactions
- **Font Awesome**: Professional icon library
- **Local Storage API**: Client-side data persistence

### AI/ML Components
- **BLIP Architecture**: Vision-language pre-training model
- **Transformer Networks**: Advanced neural network architecture
- **Computer Vision**: Image feature extraction
- **NLP**: Natural language generation

## 📁 Project Structure

```
image_captioning/
├── app.py                 # Main Flask application with AI integration
├── requirements.txt       # Python dependencies
├── static/
│   ├── css/
│   │   └── styles.css     # Comprehensive styling and responsive design
│   ├── js/
│   │   └── script.js      # Frontend functionality and API interactions
│   └── uploads/          # Directory for uploaded images
└── templates/
    └── index.html         # Main HTML template with navigation
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip package manager
- Modern web browser
- GPU recommended for faster processing (but works on CPU)

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd image_captioning
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install required dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application**
   ```bash
   python app.py
   ```

5. **Open your browser and visit**
   ```
   http://localhost:5000
   ```

6. **Start uploading images and generating captions!**

## 📋 API Endpoints

### GET `/`
- **Description**: Renders the main application interface
- **Response**: HTML page with upload form and navigation

### POST `/upload`
- **Description**: Handles image file uploads
- **Request**: Multipart form data with image file
- **Response**: JSON with uploaded filename `{"filename": "image.jpg"}`

### POST `/predict`
- **Description**: Generates captions for uploaded images
- **Request**: JSON with filename `{"filename": "image.jpg"}`
- **Response**: JSON with generated caption `{"caption": "A description of the image"}`

## 🖼️ How to Use

1. **Upload Image**: Click "Choose an image" to select a file from your device
2. **Preview**: See your uploaded image in the preview section
3. **Generate Caption**: Click "Generate Caption" to process the image
4. **View Results**: See the AI-generated description in the results section
5. **Save**: Optionally save the caption to your history
6. **Browse History**: Use the history sidebar to view past captions

### Supported Image Formats
- JPEG/JPG
- PNG
- WEBP
- BMP
- And other common image formats

## 🧠 AI Model Details

### BLIP (Bootstrapping Language-Image Pre-training)
The application uses Salesforce's BLIP model, which combines:
- **Vision Transformer**: For image feature extraction
- **Text Transformer**: For language generation
- **Cross-modal Attention**: For aligning visual and textual information

### Key Capabilities
- **Object Recognition**: Identifies objects, people, and scenes
- **Context Understanding**: Provides context-aware descriptions
- **Natural Language**: Generates fluent, human-like captions
- **Multi-modal Learning**: Bridges computer vision and NLP

## 🎨 UI/UX Features

### Design Elements
- **Clean Interface**: Minimalist design focused on functionality
- **Color Scheme**: Professional blue theme with excellent contrast
- **Smooth Animations**: Hover effects and transitions
- **Responsive Layout**: Adapts to all screen sizes

### User Experience
- **Intuitive Navigation**: Clear section switching
- **Visual Feedback**: Loading indicators and status messages
- **Error Handling**: User-friendly error messages
- **Accessibility**: Well-structured semantic HTML

## 🔧 Development Features

### Code Organization
- **Modular Structure**: Separate concerns for backend and frontend
- **Clean Code**: Well-commented and organized
- **Error Handling**: Comprehensive error management
- **Security**: Safe file upload handling

### Performance Optimizations
- **Model Caching**: BLIP model loaded once at startup
- **Efficient Processing**: Optimized image handling
- **Memory Management**: Proper resource cleanup
- **Scalable Architecture**: Ready for production deployment

## 🤝 Contributing

This project demonstrates expertise in:

- **AI/ML Integration**: Implementing state-of-the-art models
- **Web Development**: Full-stack Flask application
- **Computer Vision**: Image processing and analysis
- **NLP**: Natural language generation
- **UI/UX Design**: Modern, responsive interfaces

## ⚠️ Important Notes

- **First Run**: The initial startup may take longer as the BLIP model downloads (~1.4GB)
- **Hardware Requirements**: GPU recommended for best performance
- **File Size**: Large images may take longer to process
- **Privacy**: Images are processed locally and not sent to external servers

## 📄 License

This project is licensed under the MIT License.

---

**Transform your images into descriptive captions with cutting-edge AI technology!** 🚀✨
