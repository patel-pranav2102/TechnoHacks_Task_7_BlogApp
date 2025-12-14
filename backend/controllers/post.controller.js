// controllers/post.controller.js
import Post from "../models/Post.model.js";
import mongoose from "mongoose";

export const createPost = async (req, res, next) => {
  try {
    const { title, body, author, tags } = req.body;
    if (!title || !body) return res.status(400).json({ message: "title and body required" });
    const post = await Post.create({ title, body, author, tags });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

export const getPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, tag } = req.query;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const filter = tag && typeof tag === 'string' ? { tags: tag } : {};
    const posts = await Post.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);
    const total = await Post.countDocuments(filter);
    res.json({ data: posts, meta: { total, page: pageNum, limit: limitNum } });
  } catch (err) { next(err); }
};

export const getPost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};

export const updatePost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }
    const { title, body, author, tags } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (body !== undefined) updates.body = body;
    if (author !== undefined) updates.author = author;
    if (tags !== undefined) updates.tags = tags;
    const post = await Post.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};

export const deletePost = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Deleted" });
  } catch (err) { next(err); }
};
