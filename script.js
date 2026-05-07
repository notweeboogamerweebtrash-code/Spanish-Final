let cart = [];
let total = 0;

function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  if (u && p) {
    showScreen("homeScreen");
  } else {
    alert("Enter login info");
  }
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function addToCart(item, price) {
  cart.push({item, price});
  total += price;
  updateCart();
  alert(item + " added to cart!");
}

function updateCart() {
  let list = document.getElementById("cartList");
  let totalDisplay = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach(i => {
    let li = document.createElement("li");
    li.innerText = i.item + " - $" + i.price;
    list.appendChild(li);
  });

  totalDisplay.innerText = total;
}

function checkout() {
  showScreen("checkoutScreen");
}

function resetApp() {
  cart = [];
  total = 0;
  updateCart();
  showScreen("homeScreen");
}