let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addCart(name,price){

    cart.push({
        name,
        price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added to cart");
}

function displayCart(){

    let items=document.getElementById("cartItems");

    cart.forEach(product=>{

        let li=document.createElement("li");

        li.innerHTML=
        `${product.name} - ₹${product.price}`;

        items.appendChild(li);
    });
}