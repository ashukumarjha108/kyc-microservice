import { Request, Response } from "express";
import { sendAadhaarOtp, verifyAadhaarOtp } from "../services/surepass.service";

export const sendOtp = async (req: Request, res: Response) => {
  const { aadhaar } = req.body;

  if (!aadhaar) {
    return res.status(400).json({ success: false, message: "Aadhaar number is required" });
  }

  try {
    const response = await sendAadhaarOtp(aadhaar);
    // Success response contains data.client_id
    res.json({ success: true, data: response.data });
  } catch (err: any) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { client_id, otp } = req.body;

  if (!client_id || !otp) {
    return res.status(400).json({ success: false, message: "Client ID and OTP are required" });
  }

  try {
    const response = await verifyAadhaarOtp(client_id, otp);
    res.json({ success: true, data: response.data });
  } catch (err: any) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};