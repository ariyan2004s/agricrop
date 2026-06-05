from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import pickle
import numpy as np

import google.generativeai as genai

from dotenv import load_dotenv
from pathlib import Path
import os

app = FastAPI()

# Load .env
env_path = Path(__file__).parent / ".env"
load_dotenv(dotenv_path=env_path)

# Gemini setup
genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)



gemini_model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load ML model
model = pickle.load(
    open("crop_model.pkl", "rb")
)
crop_encoder = pickle.load(
    open("crop_encoder.pkl", "rb")
)

# -------------------------
# HOME
# -------------------------

@app.get("/")
def home():
    return {
        "message": "Crop Recommendation API"
    }

class PredictRequest(BaseModel):
    Temparature: float
    Humidity: float
    Moisture: float
    Soil_Type: int
    Nitrogen: float
    Potassium: float
    Phosphorous: float

@app.post("/predict")
def predict(data: PredictRequest):

    features = np.array([[
        data.Temparature,
        data.Humidity,
        data.Moisture,
        data.Soil_Type,
        data.Nitrogen,
        data.Potassium,
        data.Phosphorous
    ]])

    prediction = model.predict(features)

    crop = crop_encoder.inverse_transform(
        prediction
    )[0]

    return {
        "recommended_crop": crop
    }

# -------------------------
# PREDICT
# -------------------------


# -------------------------
# CHAT
# -------------------------

class ChatRequest(BaseModel):
    messages: list

@app.post("/chat")
async def chat(req: ChatRequest):

    try:

        user_message = req.messages[-1]["content"]

        response = gemini_model.generate_content(
            f"""
            You are AgriSense AI.

            Answer only agriculture-related questions.

            User Question:
            {user_message}
            """
        )

        return {
            "reply": response.text
        }

    except Exception as e:

        print("CHAT ERROR:", str(e))

        return {
            "reply": f"Error: {str(e)}"
        }