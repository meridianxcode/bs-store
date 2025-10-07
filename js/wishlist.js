// wishlist.js

// Récupérer la liste de souhaits depuis le localStorage
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Ajouter un produit à la wishlist
function addToWishlist(product) {
  const exists = wishlist.find(p => p.id === product.id);
  if (!exists) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
  }
}

// Retirer un produit de la wishlist
function removeFromWishlist(productId) {
  wishlist = wishlist.filter(p => p.id !== productId);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistUI();
}

// Mettre à jour l'affichage du nombre d'articles
function updateWishlistUI() {
  const tips = document.querySelectorAll(".icon_heart_alt .tip");
  tips.forEach(t => (t.textContent = wishlist.length));
}

// Vérifier si un produit est déjà dans la wishlist
function isInWishlist(productId) {
  return wishlist.some(p => p.id === productId);
}

// Initialisation au chargement
document.addEventListener("DOMContentLoaded", () => {
  updateWishlistUI();

  // Délégation d'événements : clic sur l'icône de cœur
  document.body.addEventListener("click", (e) => {
    const heart = e.target.closest(".product__hover .icon_heart_alt");
    if (heart) {
      e.preventDefault();

      // Trouver la carte produit correspondante
      const productCard = heart.closest(".product__item");
      const productName = productCard.querySelector("h6 a").textContent;
      const productImg = productCard.querySelector(".product__item__pic").style.backgroundImage
        .replace('url("', '')
        .replace('")', '');
      const productPrice = productCard.querySelector(".product__price").textContent.trim();

      // Retrouver le produit depuis la liste globale
      let product = produits.find(p => p.nom === productName);

      // Créer un produit minimal si introuvable
      if (!product) {
        product = {
          id: Date.now(),
          nom: productName,
          image: productImg,
          prix: productPrice,
          categorie: "autre"
        };
      }

      // Ajouter ou retirer selon le cas
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
        heart.classList.remove("liked");
      } else {
        addToWishlist(product);
        heart.classList.add("liked");
      }

      // Petit feedback visuel
      heart.classList.add("pulse");
      setTimeout(() => heart.classList.remove("pulse"), 400);
    }
  });
});
