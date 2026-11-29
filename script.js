var cart = [];

var total = 0;


// Function to add food to cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total = total + price;

    showCart();
}


// Function to display cart items
function showCart() {

    var list = document.getElementById("cartItems");

    list.innerHTML = "";

    total = 0;

    for (var i = 0; i < cart.length; i++) {

        var item = document.createElement("li");

        item.innerHTML = cart[i].name + " - ₹" + cart[i].price;

        var btn = document.createElement("button");

        btn.innerHTML = "Remove";

        btn.className = "remove";

        btn.onclick = function() {

            var index = Array.from(list.children).indexOf(this.parentElement);

            cart.splice(index, 1);

            showCart();
        };

        item.appendChild(btn);

        list.appendChild(item);

        total = total + cart[i].price;

    }

    document.getElementById("total").innerHTML = total;

}


// Function to clear cart
function clearCart() {

    cart = [];

    total = 0;

    showCart();

}