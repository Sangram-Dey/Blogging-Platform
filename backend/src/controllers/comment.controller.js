const commentService = require("../services/comment.service");

const createComment = async (req, res) => {
  try {
    const { content, postId } = req.body;
    if (!content || !postId) {
      return res.status(400).json({ message: "Content and postId are required" });
    }

    const comment = await commentService.createComment({
      content,
      postId,
      userId: req.user.id,
    });
    return res.status(201).json(comment);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to create comment" });
  }
};

const getCommentsByPost = async (req, res) => {
  try {
    const comments = await commentService.getCommentsByPostId(req.params.postId);
    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to fetch comments" });
  }
};

const updateComment = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !String(content).trim()) {
      return res.status(400).json({ message: "Content is required" });
    }

    const existingComment = await commentService.getCommentById(req.params.id);
    if (!existingComment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const isOwner = existingComment.userId.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed to update this comment" });
    }

    const updated = await commentService.updateComment(req.params.id, String(content).trim());
    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to update comment" });
  }
};

const deleteComment = async (req, res) => {
  try {
    const existingComment = await commentService.getCommentById(req.params.id);
    if (!existingComment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const isOwner = existingComment.userId.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed to delete this comment" });
    }

    await commentService.deleteComment(req.params.id);
    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Failed to delete comment" });
  }
};

module.exports = {
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
};
