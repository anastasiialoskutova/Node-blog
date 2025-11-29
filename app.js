// Підключаємо dotenv, щоб читати .env при локальному запуску
require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require('path');
const postRoutes = require("./routes/postRoutes");

const PORT = process.env.PORT || 3000; // Бере порт з Environment Variables або 3000
const db = process.env.MONGO_URI;       // Бере MongoDB URI з Environment Variables

const app = express();

// Шаблонізатор
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

// Головна сторінка
app.get("/", (req, res) => {
  res.render("index", { title: 'Home' });
});

// Використання роутів
app.use("/", postRoutes);

// Підключення MongoDB та запуск сервера
async function start() {
  try {
    await mongoose.connect(db);
    console.log("MongoDB connected successfully!");
    app.listen(PORT, () => {
      console.log(`Сервер запущено на http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

start();
