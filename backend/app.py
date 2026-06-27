import os
from fastapi import FastAPI
import numpy as np
import joblib
from fastapi.middleware.cors import CORSMiddleware

from scheduler import (
    select_best_fog_node,
    calculate_energy,
    qos_check
)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Load model from models/model.pkl
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model = joblib.load(os.path.join(BASE_DIR, "models", "model.pkl"))


@app.post("/predict")
def predict(data: dict):

    # SAFE INPUT HANDLING
    cpu = data.get("CPU_Usage(%)", data.get("cpu_utilization", 0))
    memory = data.get("Memory_Usage(MB)", data.get("memory_usage", 0))
    latency = data.get("Network_Latency(ms)", data.get("network_latency", 0))
    jitter = data.get("Jitter(ms)", data.get("jitter", 0))
    exec_time = data.get("Task_Execution_Time(ms)", data.get("task_execution_time", 0))

    # ML INPUT
    features = np.array([[cpu, memory, latency, jitter, exec_time]])

    # PREDICT TIER
    predicted_tier = model.predict(features)[0]

    # FINAL FOG NODE
    final_node = select_best_fog_node(predicted_tier, latency, cpu)

    # ENERGY
    energy = calculate_energy(cpu)

    # QoS
    qos = qos_check(latency)

    return {
        "ml_prediction_tier": predicted_tier,
        "final_fog_node": final_node,
        "energy_consumed": round(energy, 2),
        "qos_status": qos
    }
