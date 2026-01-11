import express from "express";
import predictRouter from "./routes/predict.js";

const app = express();
app.use(express.json());
app.use("/predict", predictRouter);

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
