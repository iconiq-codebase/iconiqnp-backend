import { Router } from "express";
import {
  createTag,
  deleteTag,
  getTag,
  listPublicTags,
  listTags,
  updateTag,
} from "../../controllers/blogs/tag.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { tagSchema } from "../../validators/blogs/tag.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicTags);

const router = Router();

router.use(requireAuth, requirePermission("blogs"));

router.get("/", listTags);
router.get("/:id", getTag);
router.post("/", validate(tagSchema), createTag);
router.put("/:id", validate(tagSchema), updateTag);
router.delete("/:id", deleteTag);

export default router;