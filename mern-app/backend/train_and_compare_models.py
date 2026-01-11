# backend/train_and_compare_models.py
import pandas as pd
import numpy as np
import time
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor

# -------------------------
# 1. Load dataset
# -------------------------
df = pd.read_csv("data/synthetic_student_carbon_footprint_dataset.csv")

# Encode categorical variables
df = pd.get_dummies(df, columns=['car_fuel_type', 'diet_type'], drop_first=True)

# Features & target
X = df.drop('carbon_footprint_kgco2_per_month', axis=1)
y = df['carbon_footprint_kgco2_per_month']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# -------------------------
# 2. Define models
# -------------------------
models = {
    "Linear Regression": LinearRegression(),
    "Decision Tree": DecisionTreeRegressor(random_state=42),
    "Random Forest": RandomForestRegressor(n_estimators=100, random_state=42),
    "XGBoost": XGBRegressor(n_estimators=100, learning_rate=0.1, random_state=42)
}

results = {}
best_model = None
best_score = -float("inf")  # Higher R² is better

# -------------------------
# 3. Train & evaluate models
# -------------------------
for name, model in models.items():
    print(f"\nTraining {name}...")
    start_time = time.time()
    model.fit(X_train, y_train)
    train_time = time.time() - start_time
    
    # Predictions
    y_pred = model.predict(X_test)
    
    # Evaluation metrics
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    results[name] = {
        "MAE": mae,
        "RMSE": rmse,
        "R²": r2,
        "Train Time (s)": train_time
    }
    
    print(f"{name} → MAE: {mae:.2f}, RMSE: {rmse:.2f}, R²: {r2:.2f}, Time: {train_time:.2f}s")
    
    # Track best model
    if r2 > best_score:
        best_score = r2
        best_model = model
        best_model_name = name

# -------------------------
# 4. Save best model
# -------------------------
joblib.dump(best_model, "model/carbon_model.pkl")
print(f"\n✅ Best model: {best_model_name} (R² = {best_score:.2f}) saved as model/carbon_model.pkl")

# -------------------------
# 5. Show comparison table
# -------------------------
print("\nModel Comparison Results:")
for name, metrics in results.items():
    print(f"{name}: {metrics}")
