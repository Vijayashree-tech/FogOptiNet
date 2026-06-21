import pandas as pd

def preprocess(df):
    df = df.copy()

    # Normalize column names (important for Kaggle datasets)
    df.columns = df.columns.str.lower()

    # Handle missing values
    df = df.dropna()

    # QoS calculation (if not already present)
    if "network_latency" in df.columns:
        df["response_time"] = df["network_latency"]
    else:
        df["response_time"] = 0

    # QoS label (important for evaluation)
    df["qos_satisfied"] = (df["response_time"] <= 100).astype(int)

    return df
