import authRoutes from "../routes/auth.routes.js";
import userRoutes from "../routes/user.routes.js";
import surveyRoutes from "../routes/survey.routes.js";
import superAuditRoutes from "../routes/super-audit.routes.js";
import sessionRoutes from "../routes/session.routes.js";
import analyticsRoutes from "../routes/analytics.routes.js";
import reportRoutes from "../routes/report.routes.js";
import dashboardRoutes from "../routes/dashboard.routes.js";
import exportRoutes from "../routes/export.routes.js";
import tvcRoutes from "../routes/tvc.routes.js";
import { errorResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import adminLocationRoutes from "../routes/admin.location.routes.js";
import locationRoutes from "../routes/location.routes.js";
import callingRoutes from "../routes/call.routes.js";
import fieldsRoutes from "../routes/field.routes.js";
import FieldReviewRoutes from "../routes/fieldReview.routes.js";

const configureRoutes = (app) => {
  // API routes
  app.use("/api/tg/auth", authRoutes);
  app.use("/api/tg/users", userRoutes);
  app.use("/api/tg/surveys", surveyRoutes);
  // app.use('/api/tg/super-audit', superAuditRoutes);
  app.use("/api/tg/tvc", tvcRoutes);
  app.use("/api/tg/sessions", sessionRoutes);
  app.use("/api/tg/session", sessionRoutes);
  app.use("/api/tg/analytics", analyticsRoutes);
  app.use("/api/tg/reports", reportRoutes);
  app.use("/api/tg/dashboard", dashboardRoutes);
  app.use("/api/tg/export", exportRoutes);
  app.use("/api/tg/location", locationRoutes);
  app.use("/api/tg", adminLocationRoutes);
  app.use("/api/tg/calling", callingRoutes);
  app.use("/api/tg/fields", fieldsRoutes);
  app.use("/api/tg/field-review", FieldReviewRoutes);

  // Error handling
  app.use((err, req, res, next) => {
    logger.error(err.stack);
    return errorResponse(res, err.message);
  });

  // Handle 404
  app.use((req, res) => {
    return errorResponse(res, "Route not found", 404);
  });
};

export default configureRoutes;
