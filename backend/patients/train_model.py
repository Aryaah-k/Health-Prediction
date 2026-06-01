from pathlib import Path

import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

MODEL_DIR = Path(__file__).resolve().parent / "ml_models"
MODEL_PATH = MODEL_DIR / "health_model.joblib"


def label_sample(glucose, haemoglobin, cholesterol):
    abnormal_count = int(glucose >= 126) + int(haemoglobin < 12) + int(cholesterol >= 240)
    if abnormal_count >= 2 or glucose >= 200 or cholesterol >= 300 or haemoglobin < 8:
        return "Needs Medical Consultation"
    if glucose >= 126:
        return "Diabetes Risk"
    if glucose >= 100:
        return "Prediabetes Risk"
    if cholesterol >= 200:
        return "High Cholesterol Risk"
    if haemoglobin < 12:
        return "Anemia Risk"
    return "Healthy"


def build_training_data(sample_count=2500, seed=42):
    rng = np.random.default_rng(seed)
    glucose = rng.normal(110, 35, sample_count).clip(65, 260)
    haemoglobin = rng.normal(13.5, 2.2, sample_count).clip(6, 18)
    cholesterol = rng.normal(195, 45, sample_count).clip(110, 340)
    x = np.column_stack([glucose, haemoglobin, cholesterol])
    y = np.array([label_sample(*row) for row in x])
    return x, y


def train():
    x, y = build_training_data()
    x_train, x_test, y_train, y_test = train_test_split(
        x,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y,
    )
    model = Pipeline(
        steps=[
            ("scaler", StandardScaler()),
            (
                "classifier",
                RandomForestClassifier(
                    n_estimators=160,
                    max_depth=8,
                    class_weight="balanced",
                    random_state=42,
                ),
            ),
        ]
    )
    model.fit(x_train, y_train)
    accuracy = model.score(x_test, y_test)
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    print(f"Saved model to {MODEL_PATH}")
    print(f"Validation accuracy: {accuracy:.3f}")


if __name__ == "__main__":
    train()
