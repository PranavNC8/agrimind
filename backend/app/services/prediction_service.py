import numpy as np
import pandas as pd

from app.services.model_loader import (
    model,
    label_encoder
)


def predict_crop(
    N,
    P,
    K,
    temperature,
    humidity,
    ph,
    rainfall,
    top_k: int = 3
):

    features = pd.DataFrame(
        [[
            N,
            P,
            K,
            temperature,
            humidity,
            ph,
            rainfall
        ]],
        columns=[
            "N",
            "P",
            "K",
            "temperature",
            "humidity",
            "ph",
            "rainfall"
        ]
    )

    probabilities = model.predict_proba(features)[0]
    top_indices = np.argsort(probabilities)[::-1][:top_k]

    recommendations = []
    for idx in top_indices:
        crop = label_encoder.inverse_transform([idx])[0]
        confidence = float(probabilities[idx])

        recommendations.append({
            "crop": crop,
            "confidence": round(confidence, 4)
        })

    return {
        "recommendations": recommendations
    }
