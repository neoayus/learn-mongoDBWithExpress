const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");

// require dbs
const Chat = require("./models/chat");

// views
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wsp");
}

app.get("/", (req, res) => {
  res.send("root is working");
});

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});

// create new Chat
let chat1 = new Chat({
  from: "ye",
  to: "kai",
  message: "ion fuck with your streams",
  created_at: new Date(),
});

chat1
  .save()
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
