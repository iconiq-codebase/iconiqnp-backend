import { Router } from "express";
import {
  getPublicSettings,
  getSettings,
  updateSettings,
} from "../../controllers/settings/settings.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { settingsSchema } from "../../validators/settings/settings.validator.js";

export const publicRouter = Router();

publicRouter.get("/", getPublicSettings);

const router = Router();

router.use(requireAuth, requirePermission("settings"));

router.get("/", getSettings);
router.put("/", validate(settingsSchema), updateSettings);

export default router;