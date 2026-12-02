document.addEventListener("DOMContentLoaded", function () {
  var countNodes = document.querySelectorAll("[data-cart-count]");
  var storedCartCount = window.localStorage.getItem("buggymart-cart-count");
  var cartCount = storedCartCount === null ? 1 : Number(storedCartCount);
  if (!Number.isInteger(cartCount) || cartCount < 0) {
    cartCount = 1;
  }
  countNodes.forEach(function (node) {
    node.textContent = String(cartCount);
  });

  var cartItem = document.querySelector("[data-cart-item]");
  if (cartItem) {
    if (cartCount === 0) {
      cartItem.hidden = true;
      document.querySelector("[data-cart-empty]").hidden = false;
      document.querySelector("[data-subtotal]").textContent = "$0.00";
      document.querySelector("[data-total]").textContent = "$0.00";
      document.querySelector(".shipping-note").textContent = "Add something lovely to your bag to qualify for free shipping.";
    } else {
      document.querySelector("[data-cart-quantity-value]").textContent = String(cartCount);
      document.querySelector("[data-item-total]").textContent = "$" + (88 * cartCount);
      document.querySelector("[data-subtotal]").textContent = "$" + (88 * cartCount).toFixed(2);
      document.querySelector("[data-total]").textContent = "$" + (88 * cartCount).toFixed(2);
    }
  }

  document.querySelectorAll("[data-quantity]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = document.querySelector("[data-quantity-value]");
      var next = Number(value.textContent) + Number(button.dataset.quantity);
      value.textContent = String(Math.max(1, next));
    });
  });

  document.querySelectorAll(".swatch").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".swatch").forEach(function (swatch) { swatch.classList.remove("selected"); });
      button.classList.add("selected");
      document.querySelector("[data-color-name]").textContent = button.dataset.color;
    });
  });

  document.querySelectorAll("[data-cart-quantity]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = document.querySelector("[data-cart-quantity-value]");
      var next = Number(value.textContent) + Number(button.dataset.cartQuantity);
      var quantity = Math.max(1, next);
      value.textContent = String(quantity);
      cartCount = quantity;
      window.localStorage.setItem("buggymart-cart-count", String(cartCount));
      document.querySelector("[data-subtotal]").textContent = "$" + (88 * quantity).toFixed(2);
      document.querySelector("[data-total]").textContent = "$" + (88 * quantity).toFixed(2);
      document.querySelector("[data-item-total]").textContent = "$" + (88 * quantity);
      countNodes.forEach(function (node) { node.textContent = String(quantity); });
    });
  });

  var removeButton = document.querySelector("[data-remove-item]");
  if (removeButton) {
    removeButton.addEventListener("click", function () {
      document.querySelector("[data-cart-item]").hidden = true;
      document.querySelector("[data-cart-empty]").hidden = false;
      cartCount = 0;
      window.localStorage.setItem("buggymart-cart-count", "0");
      document.querySelector("[data-subtotal]").textContent = "$0.00";
      document.querySelector("[data-total]").textContent = "$0.00";
      document.querySelector(".shipping-note").textContent = "Add something lovely to your bag to qualify for free shipping.";
      countNodes.forEach(function (node) { node.textContent = "0"; });
    });
  }

  document.querySelectorAll("[data-account-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.querySelector(".form-message").textContent = "Welcome to BuggyMart! (This is a demo account.)";
    });
  });

  document.querySelectorAll("[data-tab]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-tab]").forEach(function (tab) { tab.classList.remove("active"); });
      button.classList.add("active");
      var registering = button.dataset.tab === "register";
      document.querySelector("[data-account-submit]").textContent = registering ? "Create account" : "Sign in";
      document.querySelector(".account-subtitle").textContent = registering ? "A few details and you're part of the family." : "Sign in to find your saved favorites and order details.";
    });
  });

  document.querySelectorAll("[data-contact-form], .newsletter-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var message = form.querySelector(".form-message");
      if (message) {
        message.textContent = "Thanks for your note! Our team will be in touch soon.";
      } else {
        form.innerHTML = "<p class=\"newsletter-success\">Thanks for joining us. Keep an eye on your inbox!</p>";
      }
    });
  });

  document.querySelectorAll(".search-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  });

  document.querySelectorAll(".sort-label select").forEach(function (select) {
    var container = select.closest(".page-main").querySelector(".collection-grid");
    var originalCards = Array.from(container.children);
    select.addEventListener("change", function () {
      var cards = originalCards.slice();
      if (select.selectedIndex === 1) {
        cards.sort(function (a, b) {
          return Number(a.querySelector(".product-info strong").textContent.replace("$", "")) -
            Number(b.querySelector(".product-info strong").textContent.replace("$", ""));
        });
      } else if (select.selectedIndex === 2) {
        cards.sort(function (a, b) {
          return Number(b.querySelector(".product-info strong").textContent.replace("$", "")) -
            Number(a.querySelector(".product-info strong").textContent.replace("$", ""));
        });
      }
      cards.forEach(function (card) { container.appendChild(card); });
    });
  });

  document.querySelectorAll("[data-checkout]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelector("[data-checkout-message]").textContent = "Checkout is not connected in this demo.";
    });
  });

  document.querySelectorAll("[data-delayed-image] img").forEach(function (image) {
    var imageUrl = image.src;
    image.removeAttribute("src");
    window.setTimeout(function () {
      image.src = imageUrl;
    }, 1800);
  });
});
