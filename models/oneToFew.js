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
  addresses: [
    {
      _id: false, 
      location: String,
      city: String,
    },
  ],
});

const User = mongoose.model("User", userSchema);

// function to add users 
const addUsers = async () => {
  let user1 = new User({
    username: "SherlockHolmes",
    addresses: [
      {
        location: "221B Baker's Street",
        city: "London",
      },
    ],
  });
  user1.addresses.push({ location: "P32 Wallstreet ", city: "London" });
  let result = await user1.save();
  console.log(result);
};

// function call to add user
addUsers();