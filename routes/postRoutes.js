const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// Всі пости
router.get("/posts", postController.getAllPosts);

// Додати пост
router.get("/add-post", postController.getAddPostForm);
router.post("/add-post", postController.createPost);

// Редагувати пост
router.get("/edit-post/:id", postController.getEditPostForm);
router.put("/edit-post/:id", postController.updatePost);

// Видалити пост
router.delete("/posts/:id", postController.deletePost);

module.exports = router;
