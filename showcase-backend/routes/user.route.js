import express from "express";
import { authenticate } from "../middleware/authenticate.middleware.js";
import { authorize } from "../middleware/roles.middleware.js";
import { getAllUsers } from "../controller/user.controller.js";

const router = express.Router();

router.get("/", authenticate, authorize("admin"), getAllUsers);

export default router;
