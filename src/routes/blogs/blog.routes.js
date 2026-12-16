import { Router } from "express";
import {
  createBlog,
  deleteBlog,
  getBlog,
  getPublicBlog,
  listBlogs,
  listPublicBlogs,
  setBlogStatus,
  updateBlog,
} from "../../controllers/blogs/blog.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { blogSchema, blogStatusSchema } from "../../validators/blogs/blog.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicBlogs);
publicRouter.get("/:slug", getPublicBlog);

const router = Router();

router.use(requireAuth, requirePermission("blogs"));

router.get("/", listBlogs);
router.get("/:id", getBlog);
router.post("/", validate(blogSchema), createBlog);
router.put("/:id", validate(blogSchema), updateBlog);
router.patch("/:id/status", validate(blogStatusSchema), setBlogStatus);
router.delete("/:id", deleteBlog);

export default router;