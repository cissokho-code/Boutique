let panier = JSON.parse(localStorage.getItem("panier")) || [];

const contenuPanier = document.getElementById("contenu-panier");
const total = document.getElementById("total");

function afficherPanier() {
    contenuPanier.innerHTML = "";
    let somme = 0;

    panier.forEach((produit, index) => {
        contenuPanier.innerHTML += `
            <div class="ligne-panier">
                <p>${produit.nom}</p>
                <p>${produit.prix} FCFA</p>
                <button class="retirer" data-index="${index}">Retirer</button>
            </div>
        `;
        somme += produit.prix;
    });

    total.textContent = `Total : ${somme} FCFA`;
    majCompteur();
}

contenuPanier.addEventListener("click", function (event) {
    if (event.target.classList.contains("retirer")) {
        const index = Number(event.target.dataset.index);
        panier.splice(index, 1);
        localStorage.setItem("panier", JSON.stringify(panier));
        afficherPanier();
    }
});

afficherPanier();
const commander = document.getElementById("commander");

commander.addEventListener("click", () => {
    if (panier.length === 0) {
        alert("Votre panier est vide");
        return;
    }

    let message = "Bonjour, je voudrais commander : \n";
    let somme = 0;

    panier.forEach(produit => {
        message += `- ${produit.nom} : ${produit.prix} FCFA\n`;
        somme += produit.prix;
    });


    message += `Total : ${somme} FCFA`;

    const numero = "221782201216";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
});