import { Request, Response } from "express";
import { verifyPAN } from "../services/surepass.service";

// export const panVerification = async (req: Request, res: Response) => {
//   const { pan, name } = req.body;

//   if (!pan || !name) {
//     return res.status(400).json({
//       success: false,
//       message: "PAN and name are required"
//     });
//   }

//   try {
//     const result = await verifyPAN(pan, name);

//     return res.status(200).json({
//       success: true,
//       verified: result.data?.pan_status === "VALID",
//       name_match: result.data?.name_match || false,
//       pan_status: result.data?.pan_status
//     });

//   } catch (error: any) {
//     return res.status(error.status || 500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };

export const panVerification = async (req: Request, res: Response) => {
  const { pan, name } = req.body;

  // Now only requiring 'pan' to avoid the 400 error you were seeing
  if (!pan) {
    return res.status(400).json({
      success: false,
      message: "PAN is required"
    });
  }

  try {
    // Passing name as optional
    const result = await verifyPAN(pan, name);

    // return res.status(200).json({
    //   success: true,
    //   verified: result.data?.pan_status === "VALID",
    //   name_match: result.data?.name_match || false,
    //   pan_status: result.data?.pan_status,
    //   full_response: result.data // Added this to help you debug the raw response
    // });
    return res.status(200).json({
      success: true,
      // Check if status_code is 200 instead of pan_status
      verified: result.status_code === 200, 
      // Compare the name you sent with the name Surepass returned
      name_match: name ? result.data?.full_name?.toLowerCase() === name.toLowerCase() : false,
      full_response: result.data
    });

  } catch (error: any) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message
    });
  }
};