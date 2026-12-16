import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  deleteInquiry,
  getInquiry,
  listInquiries,
  setInquiryStatus,
  submitInquiry,
} from "../../controllers/inquiries/inquiry.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { inquirySchema, inquiryStatusSchema } from "../../validators/inquiries/inquiry.validator.js";

const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: { message: "Too many messages, try again later" },
});

export const publicRouter = Router();

publicRouter.post("/", submitLimiter, validate(inquirySchema), submitInquiry);

const router = Router();

router.use(requireAuth, requirePermission("inquiries"));

router.get("/", listInquiries);
router.get("/:id", getInquiry);
router.patch("/:id/status", validate(inquiryStatusSchema), setInquiryStatus);
router.delete("/:id", deleteInquiry);

export default router;