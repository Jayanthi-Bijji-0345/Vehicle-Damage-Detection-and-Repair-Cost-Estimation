from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import cv2
import numpy as np
from ultralytics import YOLO
from PIL import Image
import io
import json
import os

app = FastAPI(title="Vehicle Damage Detection API", version="1.0.0")

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global model and costs
model = None
damage_classes = {}
costs = {}

@app.on_event("startup")
async def load_model():
    global model, damage_classes, costs
    
    # Load YOLO model
    model_path = "../model/best.pt"
    model = YOLO(model_path)
    damage_classes = model.names
    
    # Load costs
    with open("costs.json", "r") as f:
        costs = json.load(f)
    
    print(f"Model loaded with {len(damage_classes)} classes")
    print("Costs loaded:", list(costs.keys())[:5], "...")

def estimate_severity(bbox, img_shape):
    """Estimate damage severity based on bbox area"""
    x1, y1, x2, y2 = bbox
    area = (x2 - x1) * (y2 - y1)
    total_area = img_shape[0] * img_shape[1]
    area_pct = area / total_area
    
    if area_pct > 0.1:
        return "high", area_pct * 100
    elif area_pct > 0.03:
        return "medium", area_pct * 100
    else:
        return "low", area_pct * 100

def calculate_cost(damage_type: str, severity: str, area_pct: float):
    """Calculate repair cost"""
    base_cost = costs.get(damage_type, 2000)
    
    severity_mult = {"low": 1.0, "medium": 2.0, "high": 3.5}
    mult = severity_mult.get(severity, 1.0)
    
    final_cost = base_cost * mult * (1 + area_pct / 100)
    return round(final_cost, 2)

@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "classes": len(damage_classes),
        "sample_classes": list(damage_classes.values())[:5]
    }

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(503, "Model not loaded")
    
    try:
        # Read image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        img_array = np.array(image)
        img_cv = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
        
        # Run inference
        results = model(img_cv)
        
        detections = []
        total_cost = 0
        
        for r in results:
            boxes = r.boxes
            if boxes is not None:
                for box in boxes:
                    # Extract bbox, conf, class
                    b = box.xyxy[0].cpu().numpy()
                    conf = box.conf[0].cpu().numpy()
                    cls_id = int(box.cls[0].cpu().numpy())
                    
                    damage_type = damage_classes[cls_id]
                    severity, area_pct = estimate_severity(b, img_cv.shape)
                    cost = calculate_cost(damage_type, severity, area_pct)
                    
                    detections.append({
                        "damage_type": damage_type,
                        "confidence": float(conf),
                        "severity": severity,
                        "area_percent": round(area_pct, 2),
                        "estimated_cost": cost,
                        "bbox": b.tolist()
                    })
                    
                    total_cost += cost
        
        return {
            "filename": file.filename,
            "detections": detections,
            "total_estimated_cost": round(total_cost, 2),
            "num_detections": len(detections)
        }
        
    except Exception as e:
        raise HTTPException(500, f"Prediction failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
