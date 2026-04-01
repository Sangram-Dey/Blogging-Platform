const Comment = require("../models/comment.model");

const createComment = async ({ content, postId, userId }) => {
  return Comment.create({ content, postId, userId });
};

const getCommentsByPostId = async (postId) => {
  return Comment.find({ postId }).populate("userId", "name email role").sort({ createdAt: -1 });
};

const getCommentById = async (commentId) => {
  return Comment.findById(commentId);
};

const updateComment = async (commentId, content) => {
  return Comment.findByIdAndUpdate(
    commentId,
    { content },
    { new: true, runValidators: true }
  ).populate("userId", "name email role");
};

const deleteComment = async (commentId) => {
  return Comment.findByIdAndDelete(commentId);
};

module.exports = {
  createComment,
  getCommentsByPostId,
  getCommentById,
  updateComment,
  deleteComment,
};
