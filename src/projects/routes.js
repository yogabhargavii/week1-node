import express from "express";
import User from "./models/User.js";

const routes = express.Router();

// ✅ GET all users
routes.get("/users", async (req, res) => {
  const users = await User.find()
  res.json(users);
});

// ✅ GET user by ID
routes.get("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

// ✅ CREATE new user
routes.post("/users", async (req, res) => {
  const newUser = {
    name: req.body.name,
  };
  try {
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ UPDATE user
routes.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ DELETE user
routes.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully", deletedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default routes;
