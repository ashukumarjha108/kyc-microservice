import { Request, Response } from "express";
import { verifyPassport } from "../services/surepass.service";

// From passport.controller.ts
export const passportVerification = async (req: Request, res: Response) => {
  const { passport_number, dob } = req.body;

  if (!passport_number || !dob) {
    return res.status(400).json({
      success: false,
      message: "Passport number and DOB required"
    });
  }

  try {
    const data = await verifyPassport(passport_number, dob);
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

