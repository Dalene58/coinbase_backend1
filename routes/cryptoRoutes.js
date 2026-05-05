import express from "express";
import { getCryptoAll } from "../controllers/cryptoController.js";

const router = express.Router();

router.get("/all", getCryptoAll);

export default router;
