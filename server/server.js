console.log("NEW SERVER FILE LOADED");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Post = require("./models/Post");
const User = require("./models/User");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection

mongoose
.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB Error:");
  console.log(err);
});

mongoose.connection.on("connected", () => {
  console.log("Mongoose Connected");
});

mongoose.connection.on("error", (err) => {
  console.log("Mongoose Error:", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose Disconnected");
});

// Home Route
app.get("/", (req, res) => {
res.send("Blog API Running...");
});

// Create New Blog Post

app.post("/api/posts", async (req, res) => {
  try {
    console.log(req.body);

    const post = await Post.create(req.body);

    res.status(201).json(post);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// Get All Blog Posts
app.get("/api/posts", async (req, res) => {
  try {
    console.log("========== GET ROUTE HIT ==========");
    console.log("Mongo State:", mongoose.connection.readyState);

    const posts = await Post.find({});

    console.log("Posts found:", posts.length);

    res.json(posts);
  } catch (error) {
    console.log("========== GET ERROR ==========");
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// Get Single Blog Post
app.get("/api/posts/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json(post);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// Update Blog Post
app.put("/api/posts/:id", async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedPost);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// Delete Blog Post
app.delete("/api/posts/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);

    res.json({
      message: "Blog Deleted Successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// Register User
app.post("/api/users/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Create new user
    const user = await User.create({
      username,
      email,
      password,
    });

    res.status(201).json({
      message: "Registration Successful",
      user,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});
// Login User
app.post("/api/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    if (user.password !== password) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    res.json({
      message: "Login Successful",
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// Forgot Password
app.put("/api/users/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    user.password = newPassword;

    await user.save();

    res.json({
  message: "Password Updated Successfully",
  user,
});
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
