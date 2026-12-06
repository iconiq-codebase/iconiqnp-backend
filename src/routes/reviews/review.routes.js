import { Router } from "express";
import {
  createReview,
  deleteReview,
  getReview,
  listPublicReviews,
  listReviews,
  setReviewStatus,
  updateReview,
} from "../../controllers/reviews/review.controller.js";
import { requireAuth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { reviewSchema, reviewStatusSchema } from "../../validators/reviews/review.validator.js";

export const publicRouter = Router();

publicRouter.get("/", listPublicReviews);

const router = Router();

router.use(requireAuth);

router.get("/", listReviews);
router.get("/:id", getReview);
router.post("/", validate(reviewSchema), createReview);
router.put("/:id", validate(reviewSchema), updateReview);
router.patch("/:id/status", validate(reviewStatusSchema), setReviewStatus);
router.delete("/:id", deleteReview);

export default router;