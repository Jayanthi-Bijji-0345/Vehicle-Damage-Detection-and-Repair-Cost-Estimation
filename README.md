# 🚗 DamageDetect AI — Vehicle Damage Detection & Repair Cost Estimation
 
An AI-powered web application that automatically detects vehicle damage from images, classifies damage types, estimates severity, and generates repair cost estimates in real time.
 
---
 
## 🔍 Overview
 
Manual vehicle damage assessment is slow, subjective, and inconsistent — causing delays in insurance claims and repair decisions. DamageDetect AI automates this process using a YOLOv8 deep learning model trained on 17 damage categories, delivering results in under 5 seconds with over 93% accuracy.
 
---
 
## ✨ Features
 
- 🔎 **Real-Time Damage Detection** — Detects multiple damage types in a single image using YOLOv8m
- 📦 **17 Damage Categories** — Dents, scratches, cracks, broken lights, bumper damage, windshield damage, and more
- ⚠️ **Severity Classification** — Automatically classifies each damage as Low, Medium, or High based on affected area
- 💰 **Repair Cost Estimation** — Generates itemised and total repair cost estimates per damage instance
- 🖥️ **Web Interface** — Clean HTML/CSS frontend with image upload and annotated result display
- ⚡ **FastAPI Backend** — High-performance REST API serving real-time model inference
---
 
## 🛠️ Tech Stack
 
| Layer | Technology |
|-------|-----------|
| Detection Model | YOLOv8m (Ultralytics) |
| Backend | FastAPI, Uvicorn |
| Image Processing | OpenCV, Pillow |
| File Handling | python-multipart |
| Frontend | HTML, CSS, JavaScript |
| Training Environment | Google Colab (GPU) |
| Language | Python 3.9+ |
 
---
 
## 📊 Model Performance
 
Trained on a custom vehicle damage dataset for 100 epochs at 640×640 resolution:
 
| Metric | Score |
|--------|-------|
| Precision | **0.927** |
| Recall | **0.931** |
| mAP@0.5 | **0.935** |
| mAP@0.5:0.95 | **0.892** |
 
The normalized confusion matrix shows near-zero inter-class confusion across all 17 damage categories — confirming strong discriminative capability even for visually similar damage types (dents vs. scratches vs. cracks).
 
---
 
## 🗂️ Damage Categories
 
| ID | Class | ID | Class |
|----|-------|----|-------|
| 0 | dent | 9 | wheel_damage |
| 1 | scratch | 10 | door_damage |
| 2 | crack | 11 | hood_damage |
| 3 | broken_light | 12 | fender_damage |
| 4 | bumper_damage | 13 | mirror_damage |
| 5 | glass_shatter | 14 | windshield_damage |
| 6 | tire_flat | 15 | grille_damage |
| 7 | missing_part | 16 | taillight_damage |
| 8 | paint_chip | | |
 
---
 
## 📁 Project Structure
 
```
├── main.py                  # FastAPI backend — inference, severity, cost estimation
├── costs.json               # Base repair costs per damage category
├── model/
│   └── best.pt              # Trained YOLOv8m weights
├── static/
│   ├── index.html           # Frontend home page
│   ├── login.html           # Login interface
│   └── style.css            # Stylesheet
├── training/
│   └── train_model.ipynb    # Model training notebook (Google Colab)
└── requirements.txt         # Python dependencies
```
 
---
 
## 🚀 Getting Started
 
### 1. Clone the repository
```bash
git clone https://github.com/Jayanthi-Bijji-0345/Vehicle-Damage-Detection-and-Repair-Cost-Estimation.git
cd Vehicle-Damage-Detection-and-Repair-Cost-Estimation
```
 
### 2. Install dependencies
```bash
pip install fastapi uvicorn ultralytics opencv-python pillow python-multipart numpy
```
 
### 3. Add the trained model
Place your trained `best.pt` file inside the `model/` directory.
 
### 4. Run the server
```bash
uvicorn main:app --host 127.0.0.1 --port 8000
```
 
### 5. Open the app
Visit `http://127.0.0.1:8000` in your browser.
 
---
 
## ⚙️ How It Works
 
```
User uploads vehicle image via web interface
        ↓
FastAPI receives image → OpenCV/Pillow preprocessing
(resize, normalize, noise reduction)
        ↓
YOLOv8m model runs inference → detects damage regions
        ↓
Each detection: bounding box + damage class + confidence score
        ↓
Severity estimated from bounding box area % of total image
(< 5% → Low, 5–15% → Medium, > 15% → High)
        ↓
Repair cost calculated:
base_cost × severity_multiplier + area_scaling
        ↓
Annotated image + itemised cost report returned to user
```
 
---
 
## 💸 Cost Estimation Logic
 
Each damage type has a predefined base cost (INR). Severity multipliers are applied:
 
| Severity | Multiplier |
|----------|-----------|
| Low | 1.0× |
| Medium | 1.5× |
| High | 2.5× |
 
Example: A medium-severity bumper dent → ₹4,000 × 1.5 = ₹6,000 base estimate.
 
---

## 🖼️ Screenshots
 
> Home page — AI-Powered Vehicle Damage Assessment interface

 <img src="WhatsApp Image 2026-04-17 at 12.48.56 PM.jpeg" width="800">
 
> Detection result — annotated image with damage labels, severity, and repair cost

<img src="WhatsApp Image 2026-04-17 at 12.50.24 PM.jpeg" width="800">
<img src="WhatsApp Image 2026-04-17 at 12.50.44 PM.jpeg" width="800">

 
---


 
## 🔬 Testing
 
| Test Type | What Was Verified |
|-----------|------------------|
| Unit (Model) | Detection accuracy, bounding box placement, confidence scores |
| Unit (Backend) | API endpoints, image processing, JSON response format |
| Unit (Frontend) | Image upload, API calls, result display |
| Integration | End-to-end data flow from upload to result |
| Performance | Inference time 1–5 seconds per image |
 
---
 
## 🚀 Future Enhancements
 
- Real-time video-based damage detection
- Cloud deployment (AWS / Azure / GCP)
- Mobile application integration
- Integration with insurance claim management systems
- IoT-connected smart camera support
---
 
## 👩‍💻 Developed By
 
**Bijji Jayanthi** — Final Year B.E. CSE, Matrusri Engineering College, Hyderabad  
📧 jayanthibijji48@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/jayanthi-bijji) | [GitHub](https://github.com/Jayanthi-Bijji-0345)
 
---
 
## 📄 License
 
This project is submitted in partial fulfillment of the B.E. degree in Computer Science & Engineering, Osmania University, 2022–2026.
 
