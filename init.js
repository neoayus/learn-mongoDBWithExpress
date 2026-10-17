const mongoose = require("mongoose");
const Chat = require("./models/chat");

// set connection
main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wsp");
}

let allChats = [
  {
    from: "ye",
    to: "kai",
    message: "ion fuck with your streams",
    created_at: new Date(),
  },
  {
    from: "kai",
    to: "ye",
    message: "well who gives a fuck about what you fuck with ",
    created_at: new Date(),
  },
  {
    from: "ye",
    to: "kai",
    message: "everyone but your lame ahh, i am the goat",
    created_at: new Date(),
  },
  {
    from: "kai",
    to: "ye",
    message: "nehh nigga, you ain't shyt",
    created_at: new Date(),
  },
  {
    from: "ye",
    to: "kai",
    message: "but you are. the SHIT.",
    created_at: new Date(),
  },
  {
    from: "kai",
    to: "ye",
    message: "you not even funny mann, GTFO",
    created_at: new Date(),
  },
  {
    from: "ye",
    to: "kai",
    message: "i fucked your mom btw.",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
