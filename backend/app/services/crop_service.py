from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent.parent
CROP_KB_PATH = BASE_DIR / "data" / "crop_knowledge_base.csv"

crop_df = pd.read_csv(CROP_KB_PATH)


def _parse_soil_types(value):
    if pd.isna(value):
        return []
    return [soil.strip() for soil in str(value).split("|") if soil.strip()]


def get_crop_details(crop_name: str):
    row = crop_df[crop_df["crop"].str.lower() == crop_name.lower()]

    if row.empty:
        return None

    details = row.iloc[0].to_dict()
    details["soil_types"] = _parse_soil_types(details.get("soil_types", ""))

    return details
