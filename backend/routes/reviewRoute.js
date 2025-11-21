import express from "express";
import multer from "multer";
import { reviewCode } from "../controllers/reviewController.js";

const router = express.Router();
const upload = multer();

router.post("/", upload.single("file"), reviewCode);

export default router;
