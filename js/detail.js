const container = document.getElementById("detailContainer");

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const recette = recettes.find(r => r.id === id);

if (recette) {
  container.innerHTML = `
    <img class="detail-img" src="${recette.image}" alt="${recette.nom}">
    <h2>${recette.nom}</h2>
    <h3>Ingrédients :</h3>
    <ul>
      ${recette.ingredients.map(i => `<li>${i}</li>`).join("")}
    </ul>
    <h3>Étapes :</h3>
    <p>${recette.etapes}</p>
  `;
}
