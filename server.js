const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* USER MODEL */

const User = mongoose.model("User",{
name:String,
email:String,
password:String
});

/* PRODUCT MODEL */

const Product = mongoose.model("Product",{
name:String,
price:Number,
image:String
});

/* CART MODEL */

const Cart = mongoose.model("Cart",{
product:String,
price:Number
});


/* REGISTER */

app.post("/register", async(req,res)=>{
const user = new User(req.body);
await user.save();
res.send("User Registered");
});


/* LOGIN */

app.post("/login", async(req,res)=>{

const user = await User.findOne({
email:req.body.email,
password:req.body.password
});

if(user){
res.send("Login Successful");
}
else{
res.send("Invalid Login");
}

});


/* ADD PRODUCT */

app.post("/addProduct", async (req, res) => {

const product = new Product({
name: req.body.name,
price: req.body.price,
image: req.body.image
});

await product.save();

res.send("Product Added");

});


/* LOAD PRODUCTS */

app.get("/products", async(req,res)=>{

const products = await Product.find();

res.json(products);

});


/* ADD TO CART */

app.post("/addToCart", async(req,res)=>{

const cartItem = new Cart({
product:req.body.product,
price:req.body.price
});

await cartItem.save();

res.send("Added to Cart");

});


/* LOAD CART */

app.get("/cart", async(req,res)=>{

const items = await Cart.find();

res.json(items);

});


app.listen(3000,()=>{
console.log("Server running on port 3000");
});
// REMOVE FROM CART
app.post("/removeFromCart", async(req,res)=>{

await Cart.deleteOne({product:req.body.product});

res.send("Item Removed");

});