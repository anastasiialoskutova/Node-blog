const express = require("express");
const mongoose = require("mongoose");
const Post = require("./models/postModel"); // підключаємо модель
const methodOverride = require("method-override");
const PORT = 3000;

const app = express();
const path = require('path')

const db = "mongodb+srv://Anastasiia:password12345678@cluster0.wrjlp.mongodb.net/Node-blog";


// Налаштування шаблонізатора
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Парсер для форм
app.use(express.urlencoded({ extended: true })); //мідлвар
app.use(express.json());
app.use(methodOverride("_method"));

// Головна сторінка
app.get("/", (req, res) => {
  res.render("index", {title: 'Home'});
});

app.get("/add-post", (req, res) => {
  res.render("add-post", {title: 'Add post'});
});

app.post("/add-post", (req, res) => {
  let { title, author } = req.body;
  let post = new Post({title, author});
  post
    .save()
    .then(() => res.redirect("/posts"))
    .catch((error) => {
        console.log(error);
        res.render("error");
    });
});

app.get("/posts", (req, res) => {
    Post.find()
    .then((posts) => res.render("posts", {title:
    "Posts", posts }))
    .catch((error) => {
        console.log(error);
        res.render("error");
    });
});

app.get("/edit-post/:id", (req, res) => {
  let id = req.params.id;

  Post.findById(id)
    .then((post) => {
      res.render("edit-post", { 
        title: post.title, 
        id: post._id, 
        post 
      });
    })
    .catch((error) => {
      console.log(error);
      res.render("error");
    });
});

app.put("/edit-post/:id", (req, res) => {
  let id = req.params.id;
  const { title, author } = req.body;

  Post.findByIdAndUpdate(id, { title, author })
    .then(() => res.redirect("/posts"))
    .catch((error) => {
      console.log(error);
      res.render("error");
    });
});

app.delete("/posts/:id", (req, res) => {
    let id = req.params.id;
    Post.findByIdAndDelete(id)
      .then((posts) => res.render("posts", {title:
      "Post", posts}))
      .catch((error) => {
        console.log(error);
        res.render("error");
      });
});

async function start() {
  try {
    await mongoose.connect(db);
    console.log("MongoDB connected successfully!");
    app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Зупинити сервер у разі помилки
  }
}

start();