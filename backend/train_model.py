import pandas as pd
import pickle

from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

# Load dataset
df = pd.read_csv("Crop_recommendation.csv")

# Encode text columns
soil_encoder = LabelEncoder()
crop_encoder = LabelEncoder()

df["Soil Type"] = soil_encoder.fit_transform(df["Soil Type"])
df["Crop Type"] = crop_encoder.fit_transform(df["Crop Type"])

# Features
X = df[
    [
        "Temparature",
        "Humidity",
        "Moisture",
        "Soil Type",
        "Nitrogen",
        "Potassium",
        "Phosphorous",
    ]
]

# Target
y = df["Crop Type"]

# Train model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

# Save model
pickle.dump(
    model,
    open("crop_model.pkl", "wb")
)

# Save encoder
pickle.dump(
    crop_encoder,
    open("crop_encoder.pkl", "wb")
)

print("Model saved successfully")