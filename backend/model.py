import pandas as pd
import joblib
from sklearn.ensemble import RandomForestClassifier

def train_model():

    print("Loading dataset...")

    df = pd.read_csv("iot_resource_allocation_dataset.csv")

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

    joblib.dump(model, "model.pkl")

    print("MODEL TRAINED SUCCESSFULLY ✅")


if __name__ == "__main__":
    train_model()