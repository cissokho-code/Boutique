const formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const message = document.getElementById("message").value;
    const texte = `Bonjour, je suis ${nom}. ${message}`;

    window.open(`https://wa.me/782201216?text=${encodeURIComponent(texte)}`, "_blank");
});