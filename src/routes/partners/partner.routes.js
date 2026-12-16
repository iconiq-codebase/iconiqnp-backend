import { Router } from "express";
import {
  createPartner,
  deletePartner,
  getPartner,
  listPartners,
  listPublicPartners,
  setPartnerStatus,
  updatePartner,
} from "../../controllers/partners/partner.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { partnerSchema, partnerStatusSchema } from "../../validators/partners/partner.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicPartners);

const router = Router();

router.use(requireAuth, requirePermission("partners"));

router.get("/", listPartners);
router.get("/:id", getPartner);
router.post("/", validate(partnerSchema), createPartner);
router.put("/:id", validate(partnerSchema), updatePartner);
router.patch("/:id/status", validate(partnerStatusSchema), setPartnerStatus);
router.delete("/:id", deletePartner);

export default router;