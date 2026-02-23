import pandas as pd
from config import LAKE_CSV_PATH

def load_lakes():
    df = pd.read_csv(LAKE_CSV_PATH)
    return df.to_dict(orient="records")