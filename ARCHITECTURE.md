# TRUSTTORA: AI-Based Deepfake Detector & Digital Evidence Trust System

## 1. System Architecture

The system follows a microservices-inspired architecture:

- **Frontend (Client-Side)**: React (Vite) + Tailwind CSS
  - Handles user interactions: Uploads, Webcam capture, Reports.
  - Communicates with Backend via REST API.
- **Backend (Server-Side)**: FastAPI (Python)
  - Processes images/videos.
  - Runs AI inference models.
  - Generates reports.
  - Handles authentication (JWT or simple token).
- **AI Engine**: PyTorch / TensorFlow
  - Uses pretrained models (e.g., MesoNet, Xception, or EfficientNet) fine-tuned on FaceForensics++.
  - Face extraction using OpenCV/dlib.
- **Database**: SQLite (for simplicity during Hackathon)
  - Stores user data, evidence hashes, and report logs.
- **Storage**: Local filesystem (or Firebase Storage for cloud).

### Flow Diagram

1. **User** uploads media -> **Frontend** sends to **Backend**.
2. **Backend** saves temp file -> **AI Engine** extracts faces -> **Model** predicts fake/real.
3. **Backend** generates report JSON -> **Frontend** displays result.

## 2. Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Lucide React (Icons), Axios.
- **Backend**: Python 3.9+, FastAPI, Uvicorn.
- **AI/ML**: PyTorch, OpenCV, MTCNN (Face detection), EfficientNet/MesoNet (Deepfake detection).
- **Database**: SQLite (built-in Python).
- **Tools**: Git, Postman (for testing), VS Code.

## 3. AI Model Explanation

- **Deepfake Detection**: We analyze artifacts (glitches) in frames that occur during face swapping.
- **Model Choice**:
  - **MesoNet**: Lightweight, good for compression artifacts.
  - **EfficientNet-B0**: Better accuracy, slightly heavier.
  - **Ensemble**: Combine both for robustness.
- **Process**:
  1. **Frame Extraction**: Split video into frames.
  2. **Face Detection**: Use MTCNN or Haarcascade to crop faces.
  3. **Preprocessing**: Resize to 256x256, normalize.
  4. **Inference**: Pass through CNN. Output probability (0.0 - 1.0).
  5. **Aggregation**: Average probabilities across frames to get video score.

## 4. Features (Hackathon Ready)

1.  **Dashboard**: Simple, clean UI for uploading.
2.  **Real-time Analysis**: Progress bar while processing.
3.  **Evidence Locker**: Hash file (SHA-256) and store timestamp to prove it hasn't changed.
4.  **Risk Report**: "High Risk" (Deepfake), "Low Risk" (Real).
5.  **Shareable Link**: Generate a link to the report.

## 5. Step-by-Step Build Guide

1.  **Setup**: Install Python, Node.js. Clone repo.
2.  **Backend**: `pip install -r requirements.txt`. Run `uvicorn main:app --reload`.
3.  **Frontend**: `npm install`. Run `npm run dev`.
4.  **Integration**: Connect API endpoints.
5.  **AI**: Download pretrained weights (e.g., from public drive links we provide or train a small on).

## 6. Dataset Suggestions

- **FaceForensics++**: Large, diverse.
- **DeepFake Detection Challenge (DFDC)**: Very high quality, harder to detect.
- **Celeb-DF**: Good quality.

## 7. Free Tools Only

- **Models**: Hugging Face (Transformers), GitHub (pretrained weights).
- **Deployment**: Render (Backend), Vercel (Frontend) - free tiers.
- **Database**: SQLite (Local), Firebase (Free tier).

## 8. Hackathon Winning Features

- **Blockchain Timestamping**: Store the hash of the evidence on a testnet (e.g., Sepolia) to make it immutable.
- **Live Webcam Analysis**: Analyze frames from webcam in real-time.
- **Browser Extension**: A simple popup that sends current image URL to backend.

## 9. Demo Flow (The Pitch)

1.  **The Hook**: "In a world of misinformation, seeing is no longer believing."
2.  **The Problem**: Show a convincing deepfake.
3.  **The Solution**: Introduce TRUSTTORA.
4.  **Live Demo**:
    - Upload a REAL video -> Show "Authentic" result.
    - Upload a FAKE video -> Show "Deepfake Detected" warning.
    - Show the "Evidence Report" with hash and timestamp.
5.  **Tech Deep Dive**: Briefly mention the CNN architecture.
6.  **Future Scope**: Blockchain integration, Mobile App.
