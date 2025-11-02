import express from "express";
import * as PostController from "../controllers/post.controller.js";

const router = express.Router();

// CRUD Routes
router.get("/", PostController.getAllPosts);
router.get("/:id", PostController.getBlogById);
router.post("/", PostController.createPost);
router.put("/:id", PostController.updatePost);
router.delete("/:id", PostController.deletePost);

export default router;
