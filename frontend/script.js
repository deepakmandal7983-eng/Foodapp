let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const foodList =
document.getElementById("food-list");

const meals =
JSON.parse(localStorage.getItem("meals")) || [];

const cartLinks =
document.querySelectorAll(".bottom-nav a");

let cartLink = null;

if(cartLinks.length > 1){

  cartLink = cartLinks[1];

}

/* RENDER MEALS */

function renderMeals(){

  foodList.innerHTML = "";

  if(meals.length === 0){

    foodList.innerHTML = `

      <div class="banner">

        <h2>No Meals Available</h2>

        <p>
          Kitchen partner has not added meals yet
        </p>

      </div>

    `;

    return;

  }

  meals.forEach((meal) => {

    foodList.innerHTML += `

      <div class="food-card">

        <img src="${meal.image}">

        <h3>${meal.name}</h3>

        <p>${meal.description}</p>

        <h4>₹${meal.price}</h4>

        <button
          class="cart-btn"
          data-name="${meal.name}"
          data-price="${meal.price}"
        >
          Order
        </button>

      </div>

    `;

  });

  setupCartButtons();

}

/* CART BUTTONS */

function setupCartButtons(){

  const buttons =
  document.querySelectorAll(".cart-btn");

  buttons.forEach((button) => {

    button.addEventListener("click", () => {

      const itemName =
      button.dataset.name;

      const itemPrice =
      button.dataset.price;

      const existingItem =
      cart.find(
        item => item.name === itemName
      );

      if(existingItem){

        existingItem.quantity++;

      }else{

        cart.push({

          name:itemName,

          price:Number(itemPrice),

          quantity:1

        });

      }

      localStorage.setItem(
        "cart",
        JSON.stringify(cart)
      );

      updateCartUI();

      console.log("Cart Updated:", cart);

    });

  });

}

/* UPDATE CART UI */

function updateCartUI(){

  if(cartLink){

    let totalItems = 0;

    cart.forEach((item) => {

      totalItems += item.quantity;

    });

    cartLink.innerHTML =
    `🛒 Cart (${totalItems})`;

  }

}

/* INITIAL LOAD */

renderMeals();

updateCartUI();