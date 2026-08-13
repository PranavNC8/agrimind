# Dataset 2 Audit Report

## Dataset Information

**Dataset Name:** Crop Recommendation Dataset (Dataset 2)

**Purpose:** External validation dataset.

---

## Dataset Shape

| Property | Value |
|----------|------:|
| Rows | 1000 |
| Columns | 8 |
| Crop Classes | 7 |

---

## Features

- Nitrogen
- Phosphorous
- Potassium
- Temperature
- Humidity
- pH
- Rainfall
- Crop

---

## Data Quality

| Check | Status |
|--------|--------|
| Missing Values | None |
| Duplicate Rows | None |
| Data Types | Correct |
| Feature Schema | Matches Dataset 1 |

---

## Crop Classes

The dataset contains only seven crops:

- Barley
- Cotton
- Maize
- Rice
- Soybean
- Sugarcane
- Wheat

---

## Statistical Summary

Compared with Dataset 1:

- Smaller temperature range
- Smaller humidity range
- Narrower pH range
- Higher average rainfall

---

## Correlation Analysis

Very weak correlations exist between nearly all features.

This differs significantly from Dataset 1 and suggests that the dataset may have been generated differently or sampled under different assumptions.

---

## Strengths

- Clean dataset
- No missing values
- Consistent schema
- Suitable for independent testing

---

## Limitations

- Only seven crop classes.
- Distribution differs from Dataset 1.
- Merging would introduce class imbalance.
- Correlation structure differs noticeably from Dataset 1.

---

# Final Verdict

**Status:** ❌ Not recommended for direct merging.

The dataset is better suited as an independent validation dataset to evaluate how well the model trained on Dataset 1 generalizes to unseen data from another source.