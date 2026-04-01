const express = require("express");
const postController = require("../controllers/post.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", postController.getPosts);
router.get("/authors/list", postController.listAuthors);
router.get("/:id", postController.getPostById);
router.post("/", protect, postController.createPost);
router.put("/:id", protect, postController.updatePost);
router.delete("/:id", protect, postController.deletePost);

module.exports = router;
