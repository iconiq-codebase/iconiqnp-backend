import { Router } from "express";
import {
  createJob,
  deleteJob,
  getJob,
  listJobs,
  listPublicJobs,
  setJobOpen,
  setJobStatus,
  updateJob,
} from "../../controllers/jobs/job.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { jobOpenSchema, jobSchema, jobStatusSchema } from "../../validators/jobs/job.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicJobs);

const router = Router();

router.use(requireAuth, requirePermission("careers"));

router.get("/", listJobs);
router.get("/:id", getJob);
router.post("/", validate(jobSchema), createJob);
router.put("/:id", validate(jobSchema), updateJob);
router.patch("/:id/status", validate(jobStatusSchema), setJobStatus);
router.patch("/:id/open", validate(jobOpenSchema), setJobOpen);
router.delete("/:id", deleteJob);

export default router;