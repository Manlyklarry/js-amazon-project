import {products} from "../data/products.js";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let productHTML = '';

products.forEach((product) => {
  productHTML += `
     <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png"
            />
            <div class="product-rating-count link-primary">87</div>
          </div>

          <div class="product-price">$${((product.priceCents) / 100).toFixed(2)}</div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id='${product.id}'>Add to Cart</button>
        </div>
  `
});

document.querySelector('.js-products-grid').innerHTML = productHTML;


document.querySelectorAll(".js-add-to-cart-button").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    //  console.log(productId);
    addToCart(productId);
  });
});


function addToCart(productId) {
  // Check if item already exists in the cart
  const existingItem = cart.find((item) => item.productId === productId);
  console.log('this is an Id', existingItem);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      productId: productId,
      quantity: 1
    });
  }

     localStorage.setItem("cart", JSON.stringify(cart));

   updateCartCount();

  console.log(cart); // See your cart update in the console
}

function updateCartCount() {
  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector(".js-cart-quantity").textContent = cartQuantity;
}

updateCartCount();





