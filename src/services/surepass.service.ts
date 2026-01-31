import axios from "axios";

const SUREPASS_BASE_URL = "https://sandbox.surepass.app";

// export const verifyPAN = async (pan: string, name: string) => {
//   try {
//     const response = await axios.post(
//       `${SUREPASS_BASE_URL}/api/v1/pan/pan`,
//       {
//         id_number: pan,
//         name: name
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.SUREPASS_API_KEY}`,
//           "Content-Type": "application/json"
//         },
//         timeout: 10000
//       }
//     );

//     return response.data;
//   } catch (error: any) {
//     console.error("Surepass error:", error.response?.data || error.message);

//     throw {
//       status: error.response?.status || 500,
//       message:
//         error.response?.data?.message ||
//         error.message ||
//         "Surepass connection failed"
//     };
//   }
// };
export const verifyPAN = async (pan: string, name?: string) => {
  try {
    // Construct payload dynamically
    const payload: any = { id_number: pan };
    if (name) {
      payload.name = name;
    }

    const response = await axios.post(
      `${SUREPASS_BASE_URL}/api/v1/pan/pan`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Surepass error:", error.response?.data || error.message);

    throw {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        "Surepass connection failed"
    };
  }
};

export const sendAadhaarOtp = async (aadhaar: string) => {
  try {
    const response = await axios.post(
      `${SUREPASS_BASE_URL}/api/v1/aadhaar/aadhaar-otp/generate`,
      {
        id_number: aadhaar
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    // This returns the client_id needed for the verify step
    return response.data;
  } catch (error: any) {
    console.error("Surepass Aadhaar OTP Error:", error.response?.data || error.message);
    throw {
      status: error.response?.status || 500,
      message: error.response?.data?.message || "Failed to send Aadhaar OTP"
    };
  }
};
export const verifyAadhaarOtp = async (clientId: string, otp: string) => {
  try {
    const response = await axios.post(
      `${SUREPASS_BASE_URL}/api/v1/aadhaar/aadhaar-otp/verify`,
      {
        client_id: clientId,
        otp: otp
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Surepass Aadhaar Verify error:", error.response?.data || error.message);

    throw {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        "Surepass Aadhaar verification failed"
    };
  }
};


// Updated verifyPassport in surepass.service.ts
export const verifyPassport = async (
  passportNumber: string,
  dob: string
) => {
  try {
    const response = await axios.post(
      `${SUREPASS_BASE_URL}/api/v1/passport/passport/passport-details`, // Updated URL
      {
        id_number: passportNumber,
        dob: dob // Ensure this is "YYYY-MM-DD"
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Surepass Passport error:", error.response?.data || error.message);

    throw {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        "Surepass Passport verification failed"
    };
  }
};