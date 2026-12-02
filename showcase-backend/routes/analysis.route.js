import express from "express";
import { authenticate } from "../middleware/authenticate.middleware.js";
import { authorize } from "../middleware/roles.middleware.js";
import { getAdminAnalysis } from "../controller/analysis.controller.js";

const router = express.Router();

router.get("/", authenticate, authorize("admin"), getAdminAnalysis);

export default router;
