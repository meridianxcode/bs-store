// Fonction pour insérer un composant HTML dans une page
async function loadComponent(selector, filePath) {
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Erreur lors du chargement de ${filePath}`);
    const html = await response.text();
    document.querySelector(selector).innerHTML = html;
  } catch (error) {
    console.error(error);
  }
}

// Chargement global (tu peux ajouter d'autres composants ici)
document.addEventListener("DOMContentLoaded", () => {
  loadComponent("preloder", "components/preloder.html");
  loadComponent("offcanvas-menu", "components/offcanvas-menu.html");
  loadComponent("header", "components/header.html");
  loadComponent("footer", "components/footer.html");
});
