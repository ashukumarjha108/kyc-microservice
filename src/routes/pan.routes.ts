import { Router } from "express";
import { panVerification } from "../controllers/pan.controller";

const router = Router();

router.post("/pan", panVerification);

export default router;
