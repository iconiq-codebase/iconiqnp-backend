import { Router } from "express";
import {
  createService,
  deleteService,
  getPublicService,
  getService,
  listPublicServices,
  listServices,
  updateService,
} from "../../controllers/services/service.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { serviceSchema } from "../../validators/services/service.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicServices);
publicRouter.get("/:slug", getPublicService);

const router = Router();

router.use(requireAuth, requirePermission("services"));

router.get("/", listServices);
router.get("/:id", getService);
router.post("/", validate(serviceSchema), createService);
router.put("/:id", validate(serviceSchema), updateService);
router.delete("/:id", deleteService);

export default router;