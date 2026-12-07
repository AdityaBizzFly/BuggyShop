document.addEventListener("DOMContentLoaded", function () {
  var cookieNotice = document.querySelector("[data-cookie-notice]");
  var cookieAccept = document.querySelector("[data-cookie-accept]");
  if (cookieNotice && cookieAccept) {
    cookieNotice.hidden = window.localStorage.getItem("buggymart-cookie-notice") === "dismissed";
    cookieAccept.addEventListener("click", function () {
      window.localStorage.setItem("buggymart-cookie-notice", "dismissed");
      cookieNotice.hidden = true;
    });
  }

  var backToTop = document.querySelector("[data-back-to-top]");
  if (backToTop) {
    var updateBackToTop = function () {
      backToTop.hidden = window.scrollY < 300;
    };
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var honeypot = form.querySelector('[name="website"]');
      if (honeypot && honeypot.value.trim() !== "") {
        event.preventDefault();
      }
    });
  });

  var productCatalog = {
    "linen-throw": {
      name: "The Sunday Linen Throw",
      price: "$88",
      description: "A lovely layer for slow mornings and cool evenings. Woven from breathable European flax linen that only gets softer with time.",
      image: "images/european-linen-throw.webp",
      gallery: ["images/european-linen-throw.webp", "images/naturally-lit-home.webp", "images/sunlit-living-room.webp"],
      alt: "The Sunday Linen Throw in a softly styled living room",
      care: "100% European flax linen. Machine wash cold on a gentle cycle and line dry for best results.",
      hasColours: true
    },
    "slow-morning-candle": {
      name: "Slow Morning Candle",
      price: "$34",
      description: "A hand-poured candle in a ceramic vessel, with a warm cedar and fig scent and an approximately 40-hour burn time.",
      image: "images/hand-poured-candle.webp",
      gallery: ["images/hand-poured-candle.webp", "images/naturally-lit-home.webp", "images/everyday-home-details.webp"],
      alt: "Slow Morning Candle in its ceramic vessel",
      care: "Trim the wick before lighting. Keep away from drafts and never leave a burning candle unattended.",
      hasColours: false
    },
    "everyday-ceramic-mug": {
      name: "Everyday Ceramic Mug",
      price: "$28",
      description: "A handmade stoneware mug in a soft chalk finish, designed for the everyday cup of tea or coffee.",
      image: "images/handmade-ceramics.webp",
      gallery: ["images/handmade-ceramics.webp", "images/everyday-home-details.webp", "images/naturally-lit-home.webp"],
      alt: "Handmade Everyday Ceramic Mug",
      care: "Handmade stoneware. Wash gently and avoid sudden temperature changes.",
      hasColours: false
    },
    "cotton-pillowcase": {
      name: "Cloud Cotton Pillowcase",
      price: "$42",
      description: "A soft, natural pillowcase in organic cotton, selected to bring a simple, comfortable layer to your bedroom.",
      image: "images/soft-cotton-bedroom.webp",
      gallery: ["images/soft-cotton-bedroom.webp", "images/sunlit-living-room.webp", "images/naturally-lit-home.webp"],
      alt: "Cloud Cotton Pillowcase on a softly made bed",
      care: "Organic cotton. Follow the care label and wash with similar colours.",
      hasColours: false
    },
    "room-mist": {
      name: "Sunday Room Mist",
      price: "$26",
      description: "A 100 ml home fragrance with hinoki and green tea notes, made for a quick refresh of your everyday space.",
      image: "images/everyday-home-details.webp",
      gallery: ["images/everyday-home-details.webp", "images/naturally-lit-home.webp", "images/sunlit-living-room.webp"],
      alt: "Sunday Room Mist in a thoughtfully styled home",
      care: "Use as directed and avoid contact with eyes and delicate surfaces.",
      hasColours: false
    },
    "ceramic-catchall": {
      name: "Little Things Catchall",
      price: "$32",
      description: "A hand-finished ceramic dish for keeping small everyday essentials together on a bedside table or entry shelf.",
      image: "images/naturally-lit-home.webp",
      gallery: ["images/naturally-lit-home.webp", "images/everyday-home-details.webp", "images/handmade-ceramics.webp"],
      alt: "Handcrafted ceramic catchall dish",
      care: "Hand-finished ceramic. Wipe with a soft damp cloth.",
      hasColours: false
    }
  };
  var selectedProductId = new URLSearchParams(window.location.search).get("item");
  var selectedProduct = selectedProductId && productCatalog[selectedProductId];
  if (selectedProduct) {
    document.title = selectedProduct.name + " | BuggyMart Home";
    document.querySelector(".detail-copy h1").textContent = selectedProduct.name;
    document.querySelector(".detail-price").firstChild.nodeValue = selectedProduct.price + " ";
    document.querySelector(".detail-price span").textContent = "Prices are for demonstration only";
    document.querySelector(".detail-description").textContent = selectedProduct.description;
    document.querySelector(".breadcrumbs span:last-child").textContent = selectedProduct.name;
    document.querySelector(".detail-main-image img").src = selectedProduct.image;
    document.querySelector(".detail-main-image img").alt = selectedProduct.alt;
    document.querySelectorAll(".detail-thumbnails img").forEach(function (image, index) {
      image.src = selectedProduct.gallery[index];
      image.alt = selectedProduct.alt;
    });
    document.querySelector(".detail-copy details p").textContent = selectedProduct.care;
    document.querySelectorAll(".detail-copy details p")[1].textContent = "This is a demonstration storefront. No orders or returns can be processed.";
    document.querySelector(".option-label").hidden = !selectedProduct.hasColours;
    document.querySelector(".swatches").hidden = !selectedProduct.hasColours;
    document.querySelector('meta[name="description"]').content = "See the " + selectedProduct.name + " in the BuggyMart home collection, with product details, materials and care notes. This page is a static demo, not a live shop.";
    document.querySelector('meta[property="og:title"]').content = selectedProduct.name + " | BuggyMart";
    document.querySelector('meta[property="og:description"]').content = selectedProduct.description;
    document.querySelector('meta[property="og:image"]').content = "https://buggyshop.vercel.app/" + selectedProduct.image;
    document.querySelector('meta[property="og:url"]').content = "https://buggyshop.vercel.app/product.html?item=" + encodeURIComponent(selectedProductId);
    document.querySelector('meta[name="twitter:title"]').content = selectedProduct.name + " | BuggyMart";
    document.querySelector('meta[name="twitter:description"]').content = selectedProduct.description;
    document.querySelector('meta[name="twitter:image"]').content = "https://buggyshop.vercel.app/" + selectedProduct.image;
    document.querySelector('link[rel="canonical"]').href = "https://buggyshop.vercel.app/product.html?item=" + encodeURIComponent(selectedProductId);
  }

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
      document.querySelector("[data-account-submit]").textContent = registering ? "Create account" : "Sign In";
      document.querySelector(".account-subtitle").textContent = registering ? "A few details and you're part of the family." : "Sign in to find your saved favourites and order details.";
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
    var input = form.querySelector('input[type="search"]');
    var container = form.closest(".page-main").querySelector(".collection-grid");
    var originalCards = Array.from(container.children);
    var categoryLabels = {
      "soft-living": "Soft living",
      "home-comforts": "Home comforts",
      "little-rituals": "Little rituals"
    };
    var requestedCategory = new URLSearchParams(window.location.search).get("category");
    var category = Object.prototype.hasOwnProperty.call(categoryLabels, requestedCategory) ? requestedCategory : "";
    var categoryDescriptions = {
      "soft-living": "Browse soft living samples from BuggyMart: European linen throws, organic cotton bedding and calm bedroom layers, presented in this static storefront demonstration.",
      "home-comforts": "Browse home comforts from BuggyMart: handmade ceramic mugs, catchall dishes and everyday stoneware, presented in this static storefront demonstration.",
      "little-rituals": "Browse little rituals from BuggyMart: hand-poured candles and room mists for everyday fragrance, presented in this static storefront demonstration."
    };
    if (category) {
      var pageMain = form.closest(".page-main");
      pageMain.querySelector(".collection-intro h1").textContent = categoryLabels[category];
      pageMain.querySelector(".breadcrumbs span:last-child").textContent = categoryLabels[category];
      document.title = categoryLabels[category] + " | BuggyMart";
      var categoryUrl = "https://buggyshop.vercel.app/products.html?category=" + encodeURIComponent(category);
      var categoryDescription = categoryDescriptions[category];
      document.querySelector('meta[name="description"]').content = categoryDescription;
      document.querySelector('meta[property="og:title"]').content = categoryLabels[category] + " | BuggyMart";
      document.querySelector('meta[property="og:description"]').content = categoryDescription;
      document.querySelector('meta[property="og:url"]').content = categoryUrl;
      document.querySelector('meta[name="twitter:title"]').content = categoryLabels[category] + " | BuggyMart";
      document.querySelector('meta[name="twitter:description"]').content = categoryDescription;
      document.querySelector('link[rel="canonical"]').href = categoryUrl;
    }

    var filterCards = function () {
      var query = input.value.trim().toLowerCase();
      originalCards.forEach(function (card) {
        var matchesCategory = !category || card.dataset.category === category;
        var matchesQuery = query === "" || card.textContent.toLowerCase().includes(query);
        card.hidden = !matchesCategory || !matchesQuery;
      });
      var count = document.querySelector(".collection-toolbar > span");
      if (count) {
        var matches = originalCards.filter(function (card) { return !card.hidden; }).length;
        count.textContent = "Showing " + matches + (matches === 1 ? " lovely thing" : " lovely things");
      }
    };

    filterCards();
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      filterCards();
    });
    input.addEventListener("input", filterCards);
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

  document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
    button.addEventListener("click", function () {
      var quantity = Number(window.localStorage.getItem("buggymart-cart-count"));
      if (!Number.isInteger(quantity) || quantity < 0) {
        quantity = 0;
      }
      var selectedQuantity = Number(document.querySelector("[data-quantity-value]").textContent);
      quantity += selectedQuantity > 0 ? selectedQuantity : 1;
      window.localStorage.setItem("buggymart-cart-count", String(quantity));
      countNodes.forEach(function (node) { node.textContent = String(quantity); });
      button.textContent = "Added to bag";
    });
  });
});
