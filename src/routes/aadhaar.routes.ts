import { Router } from "express";
import { sendOtp, verifyOtp } from "../controllers/aadhaar.controller";

const router = Router();

router.post("/aadhaar/send-otp", sendOtp);
router.post("/aadhaar/verify-otp", verifyOtp);

export default router;
