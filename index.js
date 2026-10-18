const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");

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

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
  res.send("root is working");
});

// ROUTES

// index:
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  // console.log(chats);
  res.render("index.ejs", { chats });
});

// new route :
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

// create route :
app.post("/chats", (req, res) => {
  let { from, to, message } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    message: message,
    created_at: new Date(),
  });
  // save new chat
  newChat
    .save()
    .then((res) => {
      console.log("chat was saved");
    })
    .catch((err) => {
      console.log(err);
    });

  // redirect to /chats
  res.redirect("/chats");
});

app.listen(8080, () => {
  console.log("server is listening on port 8080");
});

// Edit and Update route
// edit route
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});

// update route
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { from: newFrom, to: newTo, message: newMessage } = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    {
      from: newFrom,
      to: newTo,
      message: newMessage,
    },
    { runValidators: true, new: true },
  );
  console.log(updatedChat);
  res.redirect("/chats");
});

// delete route
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let deletedChat = await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});
