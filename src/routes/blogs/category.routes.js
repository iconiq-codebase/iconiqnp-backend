import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  listPublicCategories,
  updateCategory,
} from "../../controllers/blogs/category.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { categorySchema } from "../../validators/blogs/category.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicCategories);

const router = Router();

router.use(requireAuth, requirePermission("blogs"));

router.get("/", listCategories);
router.get("/:id", getCategory);
router.post("/", validate(categorySchema), createCategory);
router.put("/:id", validate(categorySchema), updateCategory);
router.delete("/:id", deleteCategory);

export default router;