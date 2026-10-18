const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

// set connection
main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wsp");
}

// require dbs
const Chat = require("./models/chat");

// views
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.send("root is working");
});

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});

// ROUTES
// index:
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  console.log(chats);
  res.render("index.ejs", { chats });
});

// new route :
app.get("/chats/new", async (req, res) => {
  res.render("new.ejs");
});
