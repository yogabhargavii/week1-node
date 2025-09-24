const fs = require("fs");
const path = require("path");
const os = require("os");

// Absolute file path
const filepath = path.join(__dirname, "userData.txt");

// Write dummy user data
fs.writeFileSync(filepath, "Name: Yoga Bhargavi, \nEmail: chinnykajal7@gmail.com");

// Read and display lines
const data = fs.readFileSync(filepath, "utf-8");
data.split("\n").forEach(line => console.log(line));

// Append a new user
fs.appendFileSync(filepath, "\nName: Nikhil, \nEmail: sainikhil@gmail.com");

// Absolute path
console.log("Absolute path:", filepath);

// Current OS user
console.log("Logged-in OS user:", os.userInfo().username);
