import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  deleteApplication,
  getApplication,
  getResumeUrl,
  listApplications,
  setApplicationStatus,
  submitApplication,
} from "../../controllers/applications/application.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { resumeUpload } from "../../middleware/uploads/resumeupload.js";
import { validate } from "../../middleware/validate.js";
import {
  applicationSchema,
  applicationStatusSchema,
} from "../../validators/applications/application.validator.js";

const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  message: { message: "Too many submissions, try again later" },
});

export const publicRouter = Router();

publicRouter.post("/", submitLimiter, resumeUpload, validate(applicationSchema), submitApplication);

const router = Router();

router.use(requireAuth, requirePermission("careers"));

router.get("/", listApplications);
router.get("/:id", getApplication);
router.get("/:id/resume", getResumeUrl);
router.patch("/:id/status", validate(applicationStatusSchema), setApplicationStatus);
router.delete("/:id", deleteApplication);

export default router;