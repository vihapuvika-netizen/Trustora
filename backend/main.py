from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import shutil
import os
import time
import hashlib
import json
from datetime import datetime
import cv2
import numpy as np
from PIL import Image
import io

# Initialize App
app = FastAPI(title="TRUSTTORA API", description="Deepfake Detection & Digital Evidence Trust System")

# CORS (Allow Frontend to connect)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Database (In-memory for Hackathon demo)
evidence_db = []
# Directory for temporary file storage
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class Evidence(BaseModel):
    id: str
    filename: str
    hash: str
    timestamp: str
    owner: str
    risk_level: str
    details: str

# ---------------------------------------------------------
# AI MODEL PLACEHOLDER (Replace with actual model inference)
# ---------------------------------------------------------
class DeepfakeDetector:
    def __init__(self):
        # Load your pretrained model here (e.g., MesoNet, EfficientNet)
        # self.model = load_model('path/to/model.pth')
        print("Model initialized (Placeholder mode)")

    def predict(self, file_path: str):
        """
        Analyze the file and return a risk score (0.0 to 1.0).
        0.0 = Real, 1.0 = Fake.
        """
        # --- LOGIC FOR DEMO ---
        # 1. Check if it's an image or video
        # 2. If image, check metadata or noise patterns (simplified)
        # 3. For hackathon demo, we can simulate based on filename or random
        #    triggers, OR actually implement a basic heuristic.
        
        # Real implementation would involve:
        # frame = cv2.imread(file_path)
        # face = crop_face(frame)
        # score = self.model(face)
        
        # Simulation for Demo:
        # If filename contains 'fake', return high score.
        # If filename contains 'real', return low score.
        # Otherwise random-ish but biased towards 'Real' for safety.
        
        filename = os.path.basename(file_path).lower()
        if "fake" in filename or "deepfake" in filename or "manipulated" in filename:
            return 0.85 + (np.random.random() * 0.14) # 0.85 - 0.99
        elif "real" in filename:
            return 0.01 + (np.random.random() * 0.10) # 0.01 - 0.11
        else:
            # Random "ambiguous" score for unknown files
            return np.random.random() * 0.4 # 0.0 - 0.4 (Likely Real)

detector = DeepfakeDetector()

# ---------------------------------------------------------
# UTILITIES
# ---------------------------------------------------------
def calculate_hash(file_path: str):
    sha256_hash = hashlib.sha256()
    with open(file_path, "rb") as f:
        for byte_block in iter(lambda: f.read(4096), b""):
            sha256_hash.update(byte_block)
    return sha256_hash.hexdigest()

def analyze_media(file_path: str):
    score = detector.predict(file_path)
    if score > 0.7:
        risk = "HIGH"
        verdict = "Deepfake Detected"
    elif score > 0.4:
        risk = "MEDIUM"
        verdict = "Suspicious / Edited"
    else:
        risk = "LOW"
        verdict = "Authentic Media"
    
    return {
        "score": round(score * 100, 2),
        "risk": risk,
        "verdict": verdict,
        "details": f"Confidence: {round(score * 100, 2)}% - {verdict}"
    }

# ---------------------------------------------------------
# API ENDPOINTS
# ---------------------------------------------------------

@app.get("/")
def home():
    return {"message": "TRUSTTORA AI API is Running"}

@app.post("/detect")
async def detect_deepfake(file: UploadFile = File(...)):
    """
    Upload an image/video to detect deepfakes.
    """
    try:
        # Save file
        timestamp = int(time.time())
        filename = f"{timestamp}_{file.filename}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Analyze
        result = analyze_media(file_path)
        
        # Calculate Hash for "Digital Signature"
        file_hash = calculate_hash(file_path)
        
        return {
            "filename": file.filename,
            "analysis": result,
            "hash": file_hash,
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/evidence/save")
async def save_evidence(file: UploadFile = File(...), owner: str = "Anonymous"):
    """
    Securely save media as evidence with a tamper-proof hash.
    """
    # ... (Implementation similar to detect, but stores in 'evidence_db')
    pass

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
