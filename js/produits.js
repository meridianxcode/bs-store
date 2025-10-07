// produits.js
const produits = [
  {
    "id": 1,
    "nom": "MTP-VD02D-7E Analog Watch",
    "marque": "CASIO",
    "prix": 8900,
    "promo": null,
    "categorie": "homme",
    "image": "img/product/product-1.jpeg",
    "images": [
      "img/product/product-1.jpeg",
      "img/product/product-2.jpeg",
      "img/product/product-3.jpeg",
      "img/product/product-4.jpeg",
      "img/product/product-5.jpeg",
      "img/product/product-6.jpeg",
      "img/product/product-7.jpeg",
      "img/product/product-8.jpeg",
      "img/product/product-9.jpeg"
    ],
    "couleurs": ["silver-white", "black-white", "black-black", "silver-blue", "silver-black", "gold-gold", "gold-blue", "gold-black", "gold-white"],
    "nouveaute": true,
    "rupture": false
  },
  {
    id: 2,
    nom: "Casual summer shirt",
    marque: "Basile",
    prix: 35000,
    promo: null,
    categorie: "homme",
    image: "img/product/details/product-2.jpg",
    images: [
      "img/product/details/product-2.jpg",
      "img/product/details/product-3.jpg"
    ],
    couleurs: ["blue-bg", "white-bg"],
    nouveaute: false,
    rupture: false
  },
  {
    id: 3,
    nom: "Elegant evening dress",
    marque: "Luxe",
    prix: 95000,
    promo: 90000,
    categorie: "femme",
    image: "img/product/details/product-3.jpg",
    images: [
      "img/product/details/product-3.jpg",
      "img/product/details/product-4.jpg"
    ],
    couleurs: ["red-bg", "black-bg"],
    nouveaute: true,
    rupture: false
  },
  {
    id: 4,
    nom: "Stylish sneakers",
    marque: "Sporty",
    prix: 45000,
    promo: null,
    categorie: "homme",
    image: "img/product/details/product-4.jpg",
    images: [
      "img/product/details/product-4.jpg",
      "img/product/details/product-1.jpg"
    ],
    couleurs: ["white-bg", "black-bg"],
    nouveaute: false,
    rupture: true
  },
  {
    id: 5,
    nom: "Leather handbag",
    marque: "FashionBag",
    prix: 120000,
    promo: 110000,
    categorie: "femme",
    image: "img/product/details/product-5.jpg",
    images: [
      "img/product/details/product-5.jpg",
      "img/product/details/product-3.jpg"
    ],
    couleurs: ["brown-bg", "black-bg"],
    nouveaute: true,
    rupture: false
  }
];

// ✅ Rendre le tableau disponible globalement (pas besoin d'import)
window.produits = produits;
