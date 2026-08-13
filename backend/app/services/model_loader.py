from pathlib import Path
import joblib


BASE_DIR = Path(__file__).resolve().parent.parent.parent

ARTIFACT_DIR = BASE_DIR / "artifacts"

MODEL_PATH = ARTIFACT_DIR / "random_forest.pkl"
ENCODER_PATH = ARTIFACT_DIR / "label_encoder.pkl"


model = joblib.load(MODEL_PATH)
label_encoder = joblib.load(ENCODER_PATH)