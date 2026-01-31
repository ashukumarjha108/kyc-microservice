import { Router } from "express";
import { passportVerification } from "../controllers/passport.controller";

const router = Router();

router.post("/passport", passportVerification);

export default router;
