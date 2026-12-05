//  require mongoose 
const mongoose = require("mongoose");
const { Schema } = mongoose;

// boiler plate 
main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

// schema 
const userSchema = new Schema({
  username: String, 
  email: String, 
});

const postSchema = new Schema({
  content : String, 
  likes: Number, 
  user: {
    type: Schema.Types.ObjectId, 
    ref: "User",
  }
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const addData = async () => {
  // let user1 = new User({
  //   username: "sushie", 
  //   email: "sushiewdatsauce@gmail.com",
  // })
  let user = await User.findOne({username: "sushie"})

  let post2 = new Post({
    content : "actually i don't play, but i'd love to do so",
    likes: 55,
  })
  
  post2.user = user;

  // await user.save();
  await post2.save();
}

addData();