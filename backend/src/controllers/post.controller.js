const postService = require("../services/post.service");
const Post = require("../models/post.model");
const Comment = require("../models/comment.model");

const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const post = await postService.createPost({
      title,
      content,
      author: req.user.id,
    });

    const populated = await postService.getPostById(post._id);
    return res.status(201).json(populated);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to create post" });
  }
};

const getPosts = async (req, res) => {
  try {
    const { author, search, order } = req.query;
    const posts = await postService.getAllPosts({ author, search, order });
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to fetch posts" });
  }
};

const listAuthors = async (req, res) => {
  try {
    const authors = await postService.listAuthors();
    return res.status(200).json(authors);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to fetch authors" });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await postService.getPostById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to fetch post" });
  }
};

const updatePost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const existingPost = await Post.findById(req.params.id);
    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    const isOwner = existingPost.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed to update this post" });
    }

    const updatedPost = await postService.updatePost({
      postId: req.params.id,
      title,
      content,
    });
    return res.status(200).json(updatedPost);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to update post" });
  }
};

const deletePost = async (req, res) => {
  try {
    const existingPost = await Post.findById(req.params.id);
    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    const isOwner = existingPost.author.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed to delete this post" });
    }

    await postService.deletePost(req.params.id);
    await Comment.deleteMany({ postId: req.params.id });
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to delete post" });
  }
};

module.exports = {
  createPost,
  getPosts,
  listAuthors,
  getPostById,
  updatePost,
  deletePost,
};
