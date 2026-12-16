import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  createReview,
  deleteReview,
  getReview,
  listPublicReviews,
  listReviews,
  setReviewStatus,
  submitReview,
  updateReview,
} from "../../controllers/reviews/review.controller.js";
import { requireAuth, requirePermission } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import {
  publicReviewSchema,
  reviewSchema,
  reviewStatusSchema,
} from "../../validators/reviews/review.validator.js";

const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: { message: "Too many submissions, try again later" },
});

export const publicRouter = Router();

publicRouter.get("/", listPublicReviews);
publicRouter.post("/", submitLimiter, validate(publicReviewSchema), submitReview);

const router = Router();

router.use(requireAuth, requirePermission("reviews"));

router.get("/", listReviews);
router.get("/:id", getReview);
router.post("/", validate(reviewSchema), createReview);
router.put("/:id", validate(reviewSchema), updateReview);
router.patch("/:id/status", validate(reviewStatusSchema), setReviewStatus);
router.delete("/:id", deleteReview);

export default router;