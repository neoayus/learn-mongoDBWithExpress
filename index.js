const express = require("express");
const app = express();
// const mongoose = require("mongoose");
const path = require("path");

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
