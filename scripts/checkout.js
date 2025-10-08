import { products } from "../data/products.js";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCheckout(){

let checkoutHTML = "";

cart.forEach((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);


    checkoutHTML += `
       <div class="cart-item-container js-cart-item-container">
            <div class="delivery-date">Delivery date: Tuesday, June 21</div>

            <div class="cart-item-details-grid">
              <img
                class="product-image"
                src="${product.image}"
              />
            

              <div class="cart-item-details">
                <div class="product-name">
                 ${product.name}
                </div>
                <div class="product-price">$${((product.priceCents) / 100).toFixed(2)}</div>
                <div class="product-quantity">
                  <span> Quantity: <span class="quantity-label">${cartItem.quantity}</span> </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-item-button"
                   data-product-id="${cartItem.productId}"
                  >
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input
                    type="radio"
                    checked
                    class="delivery-option-input"
                    name="delivery-option-1"
                  />
                  <div>
                    <div class="delivery-option-date">Tuesday, June 21</div>
                    <div class="delivery-option-price">FREE Shipping</div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input
                    type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1"
                  />
                  <div>
                    <div class="delivery-option-date">Wednesday, June 15</div>
                    <div class="delivery-option-price">$4.99 - Shipping</div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input
                    type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1"
                  />
                  <div>
                    <div class="delivery-option-date">Monday, June 13</div>
                    <div class="delivery-option-price">$9.99 - Shipping</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    `;
});

document.querySelector(".js-order-summary").innerHTML = checkoutHTML;


 // Attach event listeners to all delete buttons
  document.querySelectorAll(".js-delete-item-button").forEach((button) => {
    button.addEventListener("click", () => {
      const cartItemContainer = button.closest(".js-cart-item-container");
      const productId = button.dataset.productId;

      deleteCartItem(productId, cartItemContainer);
    });
  });
}

  function deleteCartItem(productId, element) {
  // Filter out the deleted product
  const newCart = cart.filter((item) => item.productId !== productId); 
  cart = newCart;

  // Update localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Remove the HTML element from the DOM
  element.remove();

  // Optionally, update cart count or totals
  updateCartCount();

}

// Render the checkout page on load
renderCheckout();   