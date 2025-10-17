import express from "express";
import routes from "./routes.js";
import { connectDB } from "./db.js";

const PORT = 3000;
const app = express();
app.use(express.json())

connectDB();

app.use("/", routes)
app.listen(PORT, () => {
    console.log(`Your app is running on ${PORT}`)
})