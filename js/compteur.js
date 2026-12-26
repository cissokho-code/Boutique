function majCompteur() {
    const articles = JSON.parse(localStorage.getItem("panier")) || [];
    const element = document.getElementById("compteur");
    if (element) {
        element.textContent = articles.length;
    }
}

majCompteur();