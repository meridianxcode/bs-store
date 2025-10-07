// cart.js

// Récupérer le panier depuis le localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Ajouter un produit au panier
function addToCart(product, quantity = 1) {
  const existing = cart.find(p => p.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();

  showCustomAlert(`"${product.nom}" ajouté au panier !`);
}

// Retirer un produit du panier
function removeFromCart(productId) {
  cart = cart.filter(p => p.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// Mettre à jour l'affichage du panier
function updateCartUI() {
  const tips = document.querySelectorAll(".icon_bag_alt .tip");
  const total = cart.reduce((acc, p) => acc + p.quantity, 0);
  tips.forEach(t => (t.textContent = total));
}

// Modifier la quantité d'un produit
function updateCartQuantity(productId, quantity) {
  const product = cart.find(p => p.id === productId);
  if (product) {
    product.quantity = quantity;
    if (product.quantity <= 0) removeFromCart(productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
  }
}

function showCustomAlert(message, duration = 2000) {
  const alertEl = document.getElementById("custom-alert");
  alertEl.textContent = message;
  alertEl.classList.add("show");

  setTimeout(() => {
    alertEl.classList.remove("show");
  }, duration);
}

// Attendre que les produits soient générés
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();

  // Délégation d’événements : écouter le clic sur l’icône panier dynamiquement
  document.body.addEventListener("click", (e) => {
    const icon = e.target.closest(".product__hover .icon_bag_alt");
    if (icon) {
      e.preventDefault();

      // Trouver la carte produit correspondante
      const productCard = icon.closest(".product__item");
      const productName = productCard.querySelector("h6 a").textContent;
      const productImg = productCard.querySelector(".product__item__pic").style.backgroundImage
        .replace('url("', '')
        .replace('")', '');
      const productPrice = productCard.querySelector(".product__price").textContent.trim();

      // Retrouver l’objet produit dans le tableau "produits" (si défini)
      let product = produits.find(p => p.nom === productName);

      // Sinon on crée un objet minimal (sécurité)
      if (!product) {
        product = {
          id: Date.now(),
          nom: productName,
          image: productImg,
          prix: productPrice,
          categorie: "autre"
        };
      }

      addToCart(product, 1);

      // Feedback visuel
      icon.classList.add("added");
      setTimeout(() => icon.classList.remove("added"), 500);
    }
  });
});
