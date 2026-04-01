const Post = require("../models/post.model");
const User = require("../models/user.model");

const createPost = async ({ title, content, author }) => {
  return Post.create({ title, content, author });
};

const getAllPosts = async ({ author, search, order = "desc" }) => {
  const query = {};

  if (author) {
    query.author = author;
  }

  if (search && String(search).trim()) {
    query.title = { $regex: String(search).trim(), $options: "i" };
  }

  const createdAt = order === "asc" ? 1 : -1;

  return Post.find(query)
    .populate("author", "name email role")
    .sort({ createdAt })
    .lean();
};

const listAuthors = async () => {
  return User.find().select("name email role").sort({ name: 1 }).lean();
};

const getPostById = async (postId) => {
  return Post.findById(postId).populate("author", "name email role");
};

const updatePost = async ({ postId, title, content }) => {
  return Post.findByIdAndUpdate(
    postId,
    { title, content },
    { new: true, runValidators: true }
  ).populate("author", "name email role");
};

const deletePost = async (postId) => {
  return Post.findByIdAndDelete(postId);
};

module.exports = {
  createPost,
  getAllPosts,
  listAuthors,
  getPostById,
  updatePost,
  deletePost,
};
