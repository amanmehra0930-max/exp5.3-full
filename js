const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/ecommerceDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log("Connection error:", err));

const variantSchema = new mongoose.Schema({
  color: String,
  size: String,
  stock: Number
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  variants: [variantSchema]
});

const Product = mongoose.model("Product", productSchema);

async function run() {
  await Product.deleteMany();

  await Product.insertMany([
    {
      name: "T-Shirt",
      price: 599,
      category: "Clothing",
      variants: [
        { color: "Red", size: "M", stock: 30 },
        { color: "Blue", size: "L", stock: 20 }
      ]
    },
    {
      name: "Sneakers",
      price: 2999,
      category: "Footwear",
      variants: [
        { color: "White", size: "8", stock: 15 },
        { color: "Black", size: "9", stock: 10 }
      ]
    },
    {
      name: "Watch",
      price: 1999,
      category: "Accessories",
      variants: [
        { color: "Silver", size: "Standard", stock: 25 },
        { color: "Black", size: "Standard", stock: 18 }
      ]
    }
  ]);

  console.log("Sample products inserted.\n");

  const allProducts = await Product.find();
  console.log("All Products:");
  console.log(allProducts);

  const clothingProducts = await Product.find({ category: "Clothing" });
  console.log("\nProducts in 'Clothing' category:");
  console.log(clothingProducts);

  const variantProjection = await Product.find({}, { name: 1, "variants.color": 1, "variants.size": 1, _id: 0 });
  console.log("\nVariant details (projected):");
  console.log(variantProjection);

  mongoose.connection.close();
}

run();
