# TRUSTTORA: AI Deepfake Detector 🛡️

**Project for Hackathon: AI-Based Digital Evidence Trust System**

Trustora helps users detect manipulated media (deepfakes) and generate tamper-proof evidence reports for legal/social verification.

## 🚀 Quick Start

### 1. Backend Setup (Python)

```bash
cd backend
pip install -r requirements.txt
python main.py
```

_Server runs at: http://localhost:8000_

### 2. Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

_App runs at: http://localhost:5173_

## 📁 Project Structure

- **backend/**: FastAPI server, AI logic, file hashing.
  - `main.py`: API endpoints.
  - `utils/evidence_generator.py`: Generates secure JSON reports.
  - `models/`: Place your .pth or .h5 models here.
- **frontend/**: React UI with Tailwind CSS.
  - `src/App.jsx`: Main interface.
- **ARCHITECTURE.md**: Full system design documentation.
- **AI_INTEGRATION_GUIDE.md**: How to add real ML models.

## ✨ Features

- **Deepfake Scanning**: Analyze video/audio for manipulation.
- **Trust Score**: Real vs Fake probability.
- **Secure Capture**: Timestamped & Hashed media capture.
- **Evidence Report**: JSON report proving file integrity.

## 🤖 AI Model Info

We use a hybrid approach (conceptually):

- **MesoNet** for video compression artifacts.
- **FaceForensics++** dataset for training.
  See `backend/AI_INTEGRATION_GUIDE.md` for details.

---

_Built with ❤️ for the Hackathon_
