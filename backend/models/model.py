import os
import pandas as pd
import joblib
from sklearn.ensemble import RandomForestClassifier

def train_model():

    print("Loading dataset...")

    # Path to dataset inside models/dataset/
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(BASE_DIR, "dataset", "iot_resource_allocation_dataset.csv")

    df = pd.read_csv(dataset_path)

    df.columns = df.columns.str.strip()

    print("Dataset loaded!")

    features = [
        "CPU_Usage(%)",
        "Memory_Usage(MB)",
        "Network_Latency(ms)",
        "Jitter(ms)",
        "Task_Execution_Time(ms)"
    ]

    X = df[features]

    y = df["Processing_Tier"]

    print("Training model...")

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)

    # Save model.pkl inside models/
    model_path = os.path.join(BASE_DIR, "model.pkl")
    joblib.dump(model, model_path)

    print("MODEL TRAINED SUCCESSFULLY ✅")


if __name__ == "__main__":
    train_model()
