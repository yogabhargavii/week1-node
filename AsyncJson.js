// Write a function that reads userData.txt asynchronously and logs each line.
// Append a new line asynchronously.
// Fetch posts from jsonplaceholder and write them into posts.json file
const axios = require("axios")
const fs = require("fs").promises
async function readText() {
    try {
        const data = await fs.readFile("userData.txt", "utf-8")
        const line = data.split("\n")
        console.log("data", line.forEach(a => a))
    } catch (err) {
        console.log("Error", err)
    }
}
async function appendText() {
    try {
        const data = await fs.appendFile("userData.txt", "\nName: Chinny \nEmail: chinnykajal7@gmail.com")
        console.log("Update Data", data)
    } catch (err) {
        console.log("Error", err)
    }
}
async function fetchPost() {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");

    const posts = response.data;

    console.log("API RESPONSE", posts);

    await fs.writeFile("posts.json", JSON.stringify(posts, null, 2));
    console.log("✅ Posts saved to posts.json");
  } catch (err) {
    console.log("Error", err);
  }
}

readText()
appendText()
fetchPost()