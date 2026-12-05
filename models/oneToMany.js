// Require mongoose
const mongoose = require("mongoose");
const { Schema } = mongoose;

// Order schema
const orderSchema = new Schema({
  item: String,
  price: Number,
});

// Customer schema
const customerSchema = new Schema({
  name: String,

  // One-to-few relationship
  addresses: [
    {
      _id: false,
      location: String,
      city: String,
    },
  ],

  // One-to-many relationship
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

// Models
const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// Function to add orders
const addOrder = async () => {
  let result = await Order.insertMany([
    { item: "burger", price: 99 },
    { item: "pizza", price: 199 },
    { item: "chocolate", price: 50 },
  ]);

  console.log("Orders added:", result);
};

// Function to add customer
const addCustomer = async () => {
  let customer1 = new Customer({
    name: "Sherlock Holmes",
    addresses: [
      {
        location: "221B Baker's Street",
        city: "London",
      },
    ],
  });

  let order1 = await Order.findOne({ item: "burger" });
  let order2 = await Order.findOne({ item: "pizza" });

  customer1.orders.push(order1._id);
  customer1.orders.push(order2._id);

  let result = await customer1.save();

  console.log("Customer added:", result);
};

// Main function
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");

  console.log("Connection successful!");

  await addOrder();
  await addCustomer();

  // Display customer with populated orders
  let customer = await Customer.findOne({ name: "Sherlock Holmes" })
    .populate("orders");

  console.log("Customer with orders:", customer);

  await mongoose.connection.close();
}

// Execute
main().catch((err) => {
  console.log(err);
});
