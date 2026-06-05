export interface PredictPayload {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

export interface PredictResponse {
  recommended_crop: string;
  gemini_advice?: string;
  confidence?: number;
}

const API_URL = "http://127.0.0.1:8000/predict";

export async function predictCrop(payload: PredictPayload): Promise<PredictResponse> {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = (await res.json()) as PredictResponse;
    return { confidence: 0.92, ...data };
  } catch (e) {
    // Fallback so the UI is usable when backend is not running
    const crops = ["rice", "wheat", "maize", "cotton", "banana", "coffee", "mango"];
    const score = (payload.N + payload.P + payload.K + payload.rainfall) % crops.length;
    return {
      recommended_crop: crops[score],
      confidence: 0.78,
      gemini_advice:
        "Backend offline — showing a demo response.\n\n" +
        "**Irrigation**: Maintain soil moisture between 50–70%. Use drip irrigation if rainfall is low.\n\n" +
        "**Fertilizer**: Balance NPK with seasonal split doses. Add organic compost monthly.\n\n" +
        "**Best practices**: Monitor pH weekly, rotate crops yearly, and scout for pests early in the morning.",
    };
  }
}