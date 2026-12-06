import { Router } from "express";
import { uploadImage } from "../../controllers/uploads/upload.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { imageUpload } from "../../middleware/uploads/imageupload.js";

const router = Router();

router.use(requireAuth);

router.post("/image", imageUpload, uploadImage);

export default router;