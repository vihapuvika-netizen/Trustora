# AI Integration Guide for Deepfake Detection

## 1. How Deepfake Detection Works

Deepfake detection models typically look for:

- **Temporal Inconsistencies**: Flickering faces across video frames.
- **Compression Artifacts**: Differences in quality between the face and the background.
- **Blending Boundaries**: Sharp edges where a fake face was pasted.
- **Eye Blinking**: Early deepfakes didn't blink naturally (though newer ones do).

## 2. Recommended Pretrained Models

For a hackathon, don't train from scratch (takes days/weeks). Use these:

1.  **MesoNet (Meso4 / MesoInception-4)**
    - _Pros_: Very lightweight, designed for deepfakes.
    - _Cons_: Older, less accurate on high-quality fakes.
    - _Source_: [MesoNet GitHub](https://github.com/DariusAf/MesoNet)

2.  **XceptionNet (FaceForensics++)**
    - _Pros_: Standard benchmark model, high accuracy.
    - _Cons_: Heavy, slow inference.
    - _Source_: [FaceForensics++ GitHub](https://github.com/ondyari/FaceForensics)

3.  **EfficientNet-B0**
    - _Pros_: Good balance of speed and accuracy.
    - _Cons_: Needs fine-tuning.

## 3. Libraries Required

- `torch`, `torchvision` (PyTorch)
- `opencv-python` (Frame extraction)
- `facenet-pytorch` or `mtcnn` (Face detection)
- `numpy`

## 4. Implementation Steps

### Step A: Face Extraction (Crucial!)

Deepfake models only work on the FACE, not the whole image. You must crop the face first.

```python
from facenet_pytorch import MTCNN
import cv2

mtcnn = MTCNN(keep_all=False, device='cuda' if torch.cuda.is_available() else 'cpu')

def get_face(image_path):
    img = cv2.imread(image_path)
    # Detect face
    boxes, _ = mtcnn.detect(img)
    if boxes is not None:
        # Crop the first face
        box = boxes[0]
        face = img[int(box[1]):int(box[3]), int(box[0]):int(box[2])]
        return face
    return None
```

### Step B: Loading a Pretrained Model (Example: MesoNet)

You would download `mesonet.h5` or convert weights to PyTorch.

```python
import torch
import torch.nn as nn

class Meso4(nn.Module):
    def __init__(self):
        super(Meso4, self).__init__()
        self.conv1 = nn.Conv2d(3, 8, 3, padding=1)
        self.bn1 = nn.BatchNorm2d(8)
        self.relu = nn.ReLU()
        # ... (rest of architecture)
        self.fc1 = nn.Linear(16*8*8, 1) # Boolean output (Real/Fake)

    def forward(self, x):
        # ...
        return torch.sigmoid(x)

# Load context
model = Meso4()
model.load_state_dict(torch.load('mesonet_weights.pth'))
model.eval()
```

### Step C: Inference

1. Get image/video frame.
2. Crop face.
3. Resize to 256x256.
4. Convert to Tensor.
5. `prediction = model(face_tensor)`
6. If `prediction > 0.5`, it's FAKE.

## 5. Dataset Downloads

- [FaceForensics++](https://github.com/ondyari/FaceForensics)
- [DeepFake Detection Challenge (Kaggle)](https://www.kaggle.com/c/deepfake-detection-challenge)
