import express from "express";
import cors from "cors";

import panRoutes from "./routes/pan.routes";
import aadhaarRoutes from "./routes/aadhaar.routes";
import passportRoutes from "./routes/passport.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/kyc", panRoutes);
app.use("/kyc", aadhaarRoutes);
app.use("/kyc", passportRoutes);

app.get("/", (_, res) => {
  res.json({ status: "KYC Microservice Running" });
});

export default app;
