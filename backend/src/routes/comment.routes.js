const express = require("express");
const commentController = require("../controllers/comment.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/post/:postId", commentController.getCommentsByPost);
router.post("/", protect, commentController.createComment);
router.put("/:id", protect, commentController.updateComment);
router.delete("/:id", protect, commentController.deleteComment);

module.exports = router;
