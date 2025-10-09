import express from "express";
import routes from "./routes.js";

const PORT = 3000;
const app = express();
app.use(express.json())

app.use("/", routes)
app.listen(PORT, () => {
    console.log(`Your app is running on ${PORT}`)
})