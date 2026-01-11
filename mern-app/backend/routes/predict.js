import express from "express";
import cors from "cors";
import path from "path";
import joblib from "joblib";

const router = express.Router();
router.use(cors());
router.use(express.json());

const modelPath = path.join(process.cwd(), "backend", "model");

const models = {
  "Linear Regression": joblib.load(path.join(modelPath, "linear_regression_model.pkl")),
  "Decision Tree": joblib.load(path.join(modelPath, "decision_tree_model.pkl")),
  "Random Forest": joblib.load(path.join(modelPath, "random_forest_model.pkl")),
  "XGBoost": joblib.load(path.join(modelPath, "xgboost_model.pkl")),
};

router.post("/predict", (req, res) => {
  try {
    const { model: modelName, ...features } = req.body;
    const selectedModel = models[modelName || "Random Forest"];
    
    const featureArray = [Object.values(features)]; // Convert object to array for prediction
    const prediction = selectedModel.predict(featureArray)[0]; // single prediction

    res.json({ carbon_footprint: parseFloat(prediction.toFixed(2)) });
  } catch (err) {
    console.error("Prediction error:", err);
    res.status(500).json({ error: "Prediction failed" });
  }
});

export default router;
