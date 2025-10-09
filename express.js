import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    console.log("Home port called succesfully");
    res.send("Get success")
});

app.post("/users", (req, res) => {
    const {name, email} = req.body;
    res.send
})