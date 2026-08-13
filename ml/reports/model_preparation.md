# Model Preparation Report

## Objective

Prepare the audited crop recommendation dataset for supervised machine learning.

---

## Dataset

Source: Dataset 1

Rows: 2200

Features: 7

Target Classes: 22

---

## Steps Performed

- Loaded cleaned dataset
- Separated features and target
- Encoded categorical crop labels using LabelEncoder
- Split data into training and testing subsets
- Verified class balance after splitting
- Saved preprocessing artifacts

---

## Train-Test Split

Training Samples : 1760

Testing Samples : 440

Split Ratio : 80:20

Random State : 42

Stratified : Yes

---

## Feature Scaling

Not applied.

Reason:

The baseline model uses Random Forest, which does not require feature normalization.

---

## Saved Artifacts

- label_encoder.pkl
- X_train.csv
- X_test.csv
- y_train.csv
- y_test.csv

---

## Status

Dataset successfully prepared for baseline model training.