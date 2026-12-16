import { Router } from "express";
import {
  createMember,
  deleteMember,
  getMember,
  listMembers,
  updateMember,
} from "../../controllers/teams/team.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { teamSchema } from "../../validators/teams/team.validator.js";

const router = Router();

router.use(requireAuth, requirePermission("teams"));

router.get("/", listMembers);
router.get("/:id", getMember);
router.post("/", validate(teamSchema), createMember);
router.put("/:id", validate(teamSchema), updateMember);
router.delete("/:id", deleteMember);

export default router;