import { Router } from "express";
import {
  getPopup,
  getPublicPopup,
  savePopup,
} from "../../controllers/popups/popup.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { popupSchema } from "../../validators/popups/popup.validator.js";

export const publicRouter = Router();

publicRouter.get("/", getPublicPopup);

const router = Router();

router.use(requireAuth, requirePermission("popups"));

router.get("/", getPopup);
router.put("/", validate(popupSchema), savePopup);

export default router;