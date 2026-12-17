import { Router, type IRouter } from "express";
import { HealthCheckResponse } from "@workspace/api-zod";
import { checkDbConnection } from "@workspace/db";

const router: IRouter = Router();

router.get("/healthz", (_req, res) => {
  const data = HealthCheckResponse.parse({ status: "ok" });
  res.json(data);
});

router.get("/readyz", async (req, res) => {
  try {
    await checkDbConnection();
    res.json({ status: "ok", database: "postgresql" });
  } catch (error) {
    req.log.error(
      {
        errorType: error instanceof Error ? error.name : "UnknownError",
      },
      "PostgreSQL readiness check failed",
    );
    res.status(503).json({
      status: "error",
      database: "unavailable",
    });
  }
});

export default router;
