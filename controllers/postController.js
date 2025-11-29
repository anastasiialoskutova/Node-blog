const Post = require("../models/postModel");

// Всі пости
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.render("posts", { title: "Posts", posts });
  } catch (error) {
    console.log(error);
    res.render("error");
  }
};

// Додати пост (GET форма)
exports.getAddPostForm = (req, res) => {
  res.render("add-post", { title: "Add post" });
};

// Додати пост (POST)
exports.createPost = async (req, res) => {
  const { title, author } = req.body;
  try {
    const post = new Post({ title, author });
    await post.save();
    res.redirect("/posts");
  } catch (error) {
    console.log(error);
    res.render("error");
  }
};

// Редагувати пост (GET форма)
exports.getEditPostForm = async (req, res) => {
  const id = req.params.id;
  try {
    const post = await Post.findById(id);
    res.render("edit-post", { title: post.title, post, id });
  } catch (error) {
    console.log(error);
    res.render("error");
  }
};

// Редагувати пост (PUT)
exports.updatePost = async (req, res) => {
  const id = req.params.id;
  const { title, author } = req.body;
  try {
    await Post.findByIdAndUpdate(id, { title, author });
    res.redirect("/posts");
  } catch (error) {
    console.log(error);
    res.render("error");
  }
};

// Видалити пост
exports.deletePost = async (req, res) => {
  const id = req.params.id;
  try {
    await Post.findByIdAndDelete(id);
    res.redirect("/posts");
  } catch (error) {
    console.log(error);
    res.render("error");
  }
};
