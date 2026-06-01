from pathlib import Path

import joblib
import numpy as np

MODEL_PATH = Path(__file__).resolve().parent / "ml_models" / "health_model.joblib"
LABELS = [
    "Healthy",
    "Diabetes Risk",
    "Prediabetes Risk",
    "High Cholesterol Risk",
    "Anemia Risk",
    "Needs Medical Consultation",
]


def _clinical_rule_prediction(glucose, haemoglobin, cholesterol):
    """Deterministic medical-threshold fallback used if the model file is missing."""
    abnormal_count = 0
    if glucose >= 126:
        abnormal_count += 1
    if haemoglobin < 12:
        abnormal_count += 1
    if cholesterol >= 240:
        abnormal_count += 1

    if abnormal_count >= 2 or glucose >= 200 or cholesterol >= 300 or haemoglobin < 8:
        return "Needs Medical Consultation"
    if glucose >= 126:
        return "Diabetes Risk"
    if 100 <= glucose < 126:
        return "Prediabetes Risk"
    if cholesterol >= 200:
        return "High Cholesterol Risk"
    if haemoglobin < 12:
        return "Anemia Risk"
    return "Healthy"


def predict_health_risk(glucose, haemoglobin, cholesterol):
    values = [float(glucose), float(haemoglobin), float(cholesterol)]

    if MODEL_PATH.exists():
        model = joblib.load(MODEL_PATH)
        prediction = model.predict(np.array([values]))[0]
        return str(prediction)

    return _clinical_rule_prediction(*values)
