from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from pathlib import Path

# Initialize FastAPI App
app = FastAPI(
    title="HealAI - Fracture Detection API",
    description="AI-powered X-ray fracture detection and analysis",
    version="0.1.0"
)

# Enable CORS (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create temp folder for uploads
os.makedirs("temp", exist_ok=True)

# ============ ROUTES (API Endpoints) ============

@app.get("/")
def read_root():
    """Home endpoint - Welcome message"""
    return {
        "message": "🩻 HealAI Backend Running ✅",
        "version": "0.1.0",
        "status": "healthy"
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "HealAI Fracture Detection",
        "version": "0.1.0"
    }

@app.get("/api/info")
def get_api_info():
    """Get API information"""
    return {
        "name": "HealAI Fracture Detection API",
        "description": "Detects bone fractures in X-ray images",
        "endpoints": [
            "GET /",
            "GET /health",
            "GET /api/info",
            "POST /detect-fracture"
        ]
    }

@app.post("/detect-fracture")
async def detect_fracture(file: UploadFile = File(...)):
    """
    Detect fractures in uploaded X-ray image
    
    Parameters:
    - file: X-ray image file (JPG, PNG)
    
    Returns:
    - detection results with confidence scores
    """
    try:
        # Save uploaded file
        file_path = f"temp/{file.filename}"
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        # Mock detection result (Real model will be added later)
        detection_result = {
            "status": "success",
            "filename": file.filename,
            "file_size": len(content),
            "detections": [
                {
                    "confidence": 0.92,
                    "fracture_type": "Simple fracture",
                    "location": "Left arm",
                    "severity": "Moderate"
                }
            ],
            "healing_prediction": {
                "estimated_weeks": 8,
                "confidence": 0.85
            },
            "message": "✅ Detection Complete (Mock)"
        }
        
        return detection_result
    
    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }

@app.get("/api/models")
def get_available_models():
    """Get list of available AI models"""
    return {
        "models": [
            {
                "name": "YOLOv8",
                "task": "Fracture Detection",
                "status": "Ready"
            },
            {
                "name": "ResNet50",
                "task": "Classification",
                "status": "Ready"
            },
            {
                "name": "LSTM",
                "task": "Healing Time Prediction",
                "status": "In Development"
            }
        ]
    }

# ============ MAIN ============

if __name__ == "__main__":
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,      
        reload=False
    )