import { Router } from "express";
import {
  getPopup,
  getPublicPopup,
  savePopup,
  setPopupStatus,
} from "../../controllers/popups/popup.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import {
  popupSchema,
  popupStatusSchema,
} from "../../validators/popups/popup.validator.js";

export const publicRouter = Router();

publicRouter.get("/", getPublicPopup);

const router = Router();

router.use(requireAuth);

router.get("/", getPopup);
router.put("/", validate(popupSchema), savePopup);
router.patch("/status", validate(popupStatusSchema), setPopupStatus);

export default router;