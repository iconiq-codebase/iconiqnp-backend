import { Router } from "express";
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  listPublicProjects,
  setProjectStatus,
  updateProject,
} from "../../controllers/projects/project.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { projectSchema, statusSchema } from "../../validators/projects/project.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicProjects);

const router = Router();

router.use(requireAuth, requirePermission("projects"));

router.get("/", listProjects);
router.get("/:id", getProject);
router.post("/", validate(projectSchema), createProject);
router.put("/:id", validate(projectSchema), updateProject);
router.patch("/:id/status", validate(statusSchema), setProjectStatus);
router.delete("/:id", deleteProject);

export default router;