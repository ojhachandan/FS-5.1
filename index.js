require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Insert sample products
async function insertSampleProducts() {
  await Product.deleteMany({}); // clean existing documents

  await Product.insertMany([
    {
      name: "T-Shirt",
      price: 19.99,
      category: "Clothing",
      variants: [
        { color: "Red", size: "M", stock: 50 },
        { color: "Blue", size: "L", stock: 20 }
      ]
    },
    {
      name: "Sneakers",
      price: 89.99,
      category: "Footwear",
      variants: [
        { color: "White", size: "9", stock: 15 },
        { color: "Black", size: "10", stock: 30 }
      ]
    }
  ]);

  console.log("Sample products inserted!");
}

insertSampleProducts();
