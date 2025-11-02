import { Router } from "express";
import userRoutes from "./user.routes.js";
import postRoutes from "./post.routes.js";

const router = Router();
router.use("/api", userRoutes);
router.use("/api/posts", postRoutes);

export default router;

