// REGISTER
function register(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

fetch("/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email,password})
})
.then(res=>res.text())
.then(data=>alert(data));

}


// LOGIN
function login(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

fetch("/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})
.then(res=>res.text())
.then(data=>alert(data));

}
// ADD PRODUCT
function addProduct(){

let name = document.getElementById("name").value;
let price = document.getElementById("price").value;
let image = document.getElementById("image").value;

fetch("/addProduct",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,price,image})
})
.then(res=>res.text())
.then(data=>alert(data));

}

// LOAD PRODUCTS
function loadProducts(){

fetch("/products")
.then(res=>res.json())
.then(data=>{

let div = document.getElementById("products");

div.innerHTML="";

data.forEach(p=>{

div.innerHTML += `
<div class="product">
<img src="${p.image}" width="150">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
</div>
`;

});

});

}


// ADD TO CART
function addToCart(product,price){

fetch("/addToCart",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({product,price})
})
.then(res=>res.text())
.then(data=>alert(data));

}


// LOAD CART
function loadCart(){

fetch("/cart")
.then(res=>res.json())
.then(data=>{

let div = document.getElementById("cartItems");

div.innerHTML="";

data.forEach(item=>{

div.innerHTML += `
<p>
${item.product} - ₹${item.price}
<button onclick="removeItem('${item.product}')">Remove</button>
</p>
`;

});

});

}
// REMOVE ITEM
function removeItem(product){

fetch("/removeFromCart",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({product})
})
.then(res=>res.text())
.then(data=>{
alert(data);
loadCart();
});

}
function checkout(){
alert("Checkout clicked");
window.location.href="payment.html";
}