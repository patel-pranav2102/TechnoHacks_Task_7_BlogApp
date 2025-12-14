// routes/post.routes.js
import express from "express";
import {
  createPost, getPosts, getPost, updatePost, deletePost
} from "../controllers/post.controller.js";

const router = express.Router();

router.route("/")
  .get(getPosts)
  .post(createPost);

router.route("/:id")
  .get(getPost)
  .patch(updatePost)
  .delete(deletePost);

export default router;
