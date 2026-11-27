
console.log("Bienvenue chez Urban Shop !");

const boutons = document.querySelectorAll(".acheter");

const compteur = document.querySelector("#compteur");
const total = document.querySelector("#total");
const prixTotal = document.querySelector("#prix-total");

let nombreArticles = 0;
let montantTotal = 0;

boutons.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        const produit = bouton.closest("article");

        const nom = produit.querySelector("h3").textContent;

        const prixTexte = produit.querySelector("p").textContent;

        const prix = Number(
            prixTexte.replace(/\D/g, "")
        );

        nombreArticles++;
        montantTotal += prix;

        compteur.textContent = nombreArticles;
        total.textContent = nombreArticles;

        prixTotal.textContent =
            montantTotal.toLocaleString("fr-FR");

        alert(nom + " ajouté au panier !");

    });

});
