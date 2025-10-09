import express from "express";
const routes = express.Router();

let users = [
  { id: 1, name: "Senorita" },
  { id: 2, name: "Rathod" },
];

// ✅ GET all users
routes.get("/users", (req, res) => {
  res.json(users);
});

// ✅ GET user by ID
routes.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

// ✅ CREATE new user
routes.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// ✅ UPDATE user
routes.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.name = req.body.name;
  res.json(user);
});

// ✅ DELETE user
routes.delete("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  const deletedUser = users.splice(index, 1);
  res.json({ message: "User deleted", deletedUser });
});

export default routes;
