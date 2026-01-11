import sys
import json
import pandas as pd
import joblib
import os

# Absolute path to model
script_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(script_dir, "carbon_model.pkl")

model = joblib.load(model_path)

# Read input
input_data = json.loads(sys.argv[1])
df = pd.DataFrame([input_data])

# Make sure all columns match
expected_cols = model.feature_names_in_
for col in expected_cols:
    if col not in df.columns:
        df[col] = 0
df = df[expected_cols]

prediction = model.predict(df)[0]
print(round(prediction, 2))
