import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth/auth.routes.js";
import teamRoutes, { publicRouter as publicTeamRoutes } from "./routes/teams/team.routes.js";
import jobRoutes, { publicRouter as publicJobRoutes } from "./routes/jobs/job.routes.js";
import { notFound, errorHandler } from "./middleware/error.js";
import projectRoutes, { publicRouter as publicProjectRoutes } from "./routes/projects/project.routes.js";
import uploadRoutes from "./routes/uploads/upload.routes.js";
import applicationRoutes, { publicRouter as publicApplicationRoutes } from "./routes/applications/application.routes.js";
import inquiryRoutes, { publicRouter as publicInquiryRoutes } from "./routes/inquiries/inquiry.routes.js";
import reviewRoutes, { publicRouter as publicReviewRoutes } from "./routes/reviews/review.routes.js";
import partnerRoutes, { publicRouter as publicPartnerRoutes } from "./routes/partners/partner.routes.js";
import categoryRoutes, { publicRouter as publicCategoryRoutes } from "./routes/blogs/category.routes.js";
import tagRoutes, { publicRouter as publicTagRoutes } from "./routes/blogs/tag.routes.js";
import blogRoutes, { publicRouter as publicBlogRoutes } from "./routes/blogs/blog.routes.js";
import popupRoutes, { publicRouter as publicPopupRoutes } from "./routes/popups/popup.routes.js";
import serviceRoutes, { publicRouter as publicServiceRoutes } from "./routes/services/service.routes.js";
import settingsRoutes, { publicRouter as publicSettingsRoutes } from "./routes/settings/settings.routes.js";
import usersRoutes from "./routes/users/users.routes.js";
import dashboardRoutes from "./routes/dashboard/dashboard.routes.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const app = express();

// Render terminates the public connection at one trusted reverse proxy.
app.set("trust proxy", process.env.NODE_ENV === "production" ? 1 : false);

app.use(helmet());
app.use(
  cors({
    origin: (process.env.CLIENT_URLS || "").split(","),
    credentials: true,
  })
);

app.use("/api/admin/blogs", express.json({ limit: "2mb" }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);

app.use("/api/admin/dashboard", dashboardRoutes);

app.use("/api/admin/teams", teamRoutes);
app.use("/api/teams", publicTeamRoutes);

app.use("/api/admin/projects", projectRoutes);
app.use("/api/projects", publicProjectRoutes);

app.use("/api/admin/jobs", jobRoutes);
app.use("/api/jobs", publicJobRoutes);

app.use("/api/admin/uploads", uploadRoutes);

app.use("/api/admin/applications", applicationRoutes);
app.use("/api/applications", publicApplicationRoutes);

app.use("/api/admin/inquiries", inquiryRoutes);
app.use("/api/inquiries", publicInquiryRoutes);

app.use("/api/admin/reviews", reviewRoutes);
app.use("/api/reviews", publicReviewRoutes);

app.use("/api/admin/partners", partnerRoutes);
app.use("/api/partners", publicPartnerRoutes);

app.use("/api/admin/blog-categories", categoryRoutes);
app.use("/api/blog-categories", publicCategoryRoutes);

app.use("/api/admin/blog-tags", tagRoutes);
app.use("/api/blog-tags", publicTagRoutes);

app.use("/api/admin/blogs", blogRoutes);
app.use("/api/blogs", publicBlogRoutes);

app.use("/api/admin/popups", popupRoutes);
app.use("/api/popups", publicPopupRoutes);

app.use("/api/admin/services", serviceRoutes);
app.use("/api/services", publicServiceRoutes);

app.use("/api/admin/settings", settingsRoutes);
app.use("/api/settings", publicSettingsRoutes);

app.use("/api/admin/users", usersRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
