const container = document.getElementById("recetteContainer");
const searchInput = document.getElementById("search");

// Filtre par catégorie via URL
const params = new URLSearchParams(window.location.search);
const categorieFilter = params.get("categorie");

function afficherRecettes(data) {
  container.innerHTML = "";
  data.forEach(r => {
    container.innerHTML += `
      <div class="card">
        <img src="${r.image}" alt="${r.nom}">
        <h3>${r.nom}</h3>
        <a class="btn"
          href="detail.html?id=${r.id}">
          Voir +
        </a>
      </div>
    `;
  });
}

let dataFiltre = recettes;

if (categorieFilter) {
  dataFiltre = recettes.filter(r => r.categorie === categorieFilter);
}

afficherRecettes(dataFiltre);

// Recherche par ingrédient
searchInput?.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const result = recettes.filter(r =>
    r.ingredients.some(i => i.toLowerCase().includes(value))
  );
  afficherRecettes(result);
});
