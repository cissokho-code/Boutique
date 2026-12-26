let produits = [
    {
        id: 1,
        nom: "chemise-beige-marron",
        categorie: "chemise-Africains",
        prix: 15000,
        image: "images/chemise-beige-marron-1.webp"
    },
     {
        id: 2,
        nom: "chemise-blanc-bordeaux",
         categorie: "chemise-Africains",
        prix: 15000,
         image: "images/chemise-blanc-bordeaux-1.webp"
    },
     {
        id: 3,
         nom: "chemise-blanc-marine",
         categorie: "chemise-Africains",
        prix: 15000,
         image: "images/chemise-blanc-marine-1.webp"
    },
     {
        id: 4,
         nom: "chemise-bleu-azur",
         categorie: "chemise-Africains",
        prix: 15000,
         image: "images/chemise-bleu-azur-1.webp"
    },
     {
        id: 5,
         nom: "chemise-bleu-ciel-marine",
         categorie: "chemise-Africains",
        prix: 15000,
        image: "images/chemise-bleu-ciel-marine-1.webp"
    },
     {
        id: 6,
         nom: "chemise-creme-noir",
         categorie: "chemise-Africains",
        prix: 15000,
        image: "images/chemise-creme-noir-1.webp"
    }
    ,
    {
        id: 7,
        nom: "ensemble-beige-noir",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-beige-noir-1.webp"
    },
    {
        id: 8,
        nom: "ensemble-bleu-azur",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-bleu-azur-1.webp"
    },
    {
        id: 9,
        nom: "ensemble-bleu-ciel-blanc",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-bleu-ciel-blanc-1.webp"
    },
    {
        id: 10,
        nom: "ensemble-gris-clair-noir",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-gris-clair-noir-1.webp"
    },
    {
        id: 11,
        nom: "ensemble-gris-lavande-marine",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-gris-lavande-marine-1.webp"
    },
    
    {
        id: 12,
        nom: "ensemble-beige-noir",
        categorie: "ensemble-Africains",
        prix: 20000,
        image: "images/ensemble-beige-noir-1.webp"
    },
];

const listesProduits = document.getElementById("listes-produits");

function afficherProduits(liste){
    listesProduits.innerHTML = "";

    liste.forEach(produit => {
        listesProduits.innerHTML+=`
            <div class="carte">
                <img src="${produit.image}" alt="${produit.nom}">
                <p>${produit.nom}</p>
                <p>${produit.prix} FCFA</p>
                <button class="ajouter" data-id="${produit.id}">Ajouter au panier</button>
            </div>
        `
    });
}
afficherProduits(produits)

const btn = document.querySelectorAll(".lesBoutons button");

btn.forEach(bouton =>{
    bouton.addEventListener("click" , function(){
        console.log(bouton.dataset.categorie);
    
        const categorie = bouton.dataset.categorie;

        if (categorie === "Tout") {
            afficherProduits(produits);
        }
        else {
            const resultat = produits.filter(produit => produit.categorie === categorie )
            afficherProduits(resultat)
            console.log(resultat);
        }
    })
})

// panier
let panier = JSON.parse(localStorage.getItem("panier")) || [];

listesProduits.addEventListener("click", function(event){
    if (event.target.classList.contains("ajouter")){
       const id = Number(event.target.dataset.id);

    const produit =   produits.find(produit => produit.id === id);
       panier.push(produit);
        localStorage.setItem("panier", JSON.stringify(panier));
         console.log(panier);
    }
})
const compteur = document.getElementById("compteur");
compteur.textContent = panier.length;

listesProduits.addEventListener("click", function (event) {
    if (event.target.classList.contains("ajouter")) {
        const bouton = event.target;
        compteur.textContent = panier.length;
        bouton.textContent = "Ajouté ✓";
        bouton.classList.add("ajoute");

        setTimeout(() => {
            bouton.textContent = "Ajouter au panier";
            bouton.classList.remove("ajoute");
        }, 1000);
    }
});