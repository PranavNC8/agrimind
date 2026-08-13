# Dataset 1 Audit Report

## Dataset Information

**Dataset Name:** Crop Recommendation Dataset

**Purpose:** Train the primary machine learning model for crop recommendation.

---

# Dataset Shape

| Property | Value |
|----------|------:|
| Rows | 2200 |
| Columns | 8 |
| Target Classes | 22 |

---

# Features

| Feature | Data Type | Description |
|----------|-----------|-------------|
| N | Integer | Nitrogen content in soil |
| P | Integer | Phosphorous content in soil |
| K | Integer | Potassium content in soil |
| temperature | Float | Temperature in °C |
| humidity | Float | Relative humidity (%) |
| ph | Float | Soil pH value |
| rainfall | Float | Rainfall (mm) |
| label | Categorical | Crop to be recommended |

---

# Data Quality Assessment

| Check | Result |
|--------|--------|
| Missing Values | None |
| Duplicate Rows | None |
| Incorrect Data Types | None |
| Label Inconsistency | None |

---

# Target Variable Analysis

- Number of crop classes: **22**
- Every crop contains **100 samples**.
- The dataset is perfectly balanced.
- No class imbalance techniques are required.

---

# Statistical Summary

- Nitrogen ranges from **0–140**
- Phosphorous ranges from **5–145**
- Potassium ranges from **5–205**
- Temperature ranges from **8.8°C–43.7°C**
- Humidity ranges from **14%–99%**
- Soil pH ranges from **3.5–9.9**
- Rainfall ranges from **20–299 mm**

These ranges cover diverse agricultural and climatic conditions.

---

# Correlation Analysis

- Highest observed correlation:
  - **Phosphorous ↔ Potassium = 0.74**
- Remaining feature correlations are weak.
- No evidence of severe multicollinearity.

---

# Outlier Analysis

Outliers are present in:

- Temperature
- Rainfall
- Soil pH
- Nutrient values

These observations appear to represent genuine environmental variability rather than measurement errors. Therefore, no outlier removal is recommended at this stage.

---

# Strengths

- Clean dataset
- No missing values
- No duplicate records
- Balanced target classes
- Realistic agricultural feature ranges
- Suitable for supervised classification

---

# Limitations

- The dataset appears to be highly curated, with exactly 100 samples per crop class.
- It may not fully capture the variability and imbalance present in real-world agricultural data.
- Additional datasets and external data sources (weather, market prices, geolocation) will be integrated to improve the robustness of the overall AgriMind system.

---

# Final Verdict

**Status:** Approved for Model Training

Dataset 1 is suitable as the primary training dataset for the initial version of the AgriMind crop recommendation model. It requires minimal preprocessing and provides a solid foundation for developing and evaluating machine learning models.