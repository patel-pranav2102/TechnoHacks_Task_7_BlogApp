// models/Post.model.js
import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 5, maxlength: 100 },
  body: { type: String, required: true, trim: true, minlength: 20 },
  author: { type: String, default: "Anonymous" },
  tags: [String]
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
