import { Router } from "express";
import {
  createMember,
  deleteMember,
  getMember,
  listMembers,
  listPublicMembers,
  updateMember,
} from "../../controllers/teams/team.controller.js";
import {
  getGroupPhoto,
  updateGroupPhoto,
} from "../../controllers/teams/group_photo.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import {
  groupPhotoSchema,
  teamSchema,
} from "../../validators/teams/team.validator.js";

const router = Router();

router.use(requireAuth, requirePermission("teams"));

router.get("/", listMembers);
router.get("/group-photo", getGroupPhoto);
router.put("/group-photo", validate(groupPhotoSchema), updateGroupPhoto);
router.get("/:id", getMember);
router.post("/", validate(teamSchema), createMember);
router.put("/:id", validate(teamSchema), updateMember);
router.delete("/:id", deleteMember);

export const publicRouter = Router();

publicRouter.get("/", listPublicMembers);
publicRouter.get("/group-photo", getGroupPhoto);

export default router;