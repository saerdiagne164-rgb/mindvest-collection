// SELECTION DES ELEMENTS HTML

const listeProduits = document.getElementById("listeProduits");

const nombrePanier = document.getElementById("nombrePanier");
const formulaireCommande = document.getElementById("formulaireCommande");
const resumeCommande = document.getElementById("resumeCommande");
const totalCommande = document.getElementById("totalCommande");


// 3. FONCTION AFFICHER LES PRODUITS

function afficherProduits(liste) {

    listeProduits.innerHTML = "";

    liste.forEach(produit => {
        listeProduits.innerHTML += `

            <div class="col-sm-6 col-lg-3">

                <div class="card product-card">

                    <div class="product-image">

                        <img src="${produit.image}"
                            alt="${produit.nom}"
                            loading="lazy">

                        <span class="brand-label">
                            MIND-VEST
                        </span>

                    </div>

                    <div class="card-body">

                        <span class="product-category">
                            ${produit.categorie}
                        </span>

                        <h5 class="mt-2">
                            ${produit.nom}
                        </h5>

                        <p>
                            ${produit.description}
                        </p>

                        <div class="product-price mb-3">

                            ${produit.prix.toLocaleString("fr-FR")} FCFA

                        </div>

                        <button class="btn add-btn w-100"
                            onclick="ajouterPanier(${produit.id})">

                            AJOUTER AU PANIER

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// 4. FILTRAGE DES PRODUITS

const boutonsFiltres = document.querySelectorAll(".filter-btn");

boutonsFiltres.forEach(bouton => {

    bouton.addEventListener("click", function() {

        const categorie = this.dataset.filter;

        boutonsFiltres.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        if (categorie === "Tous") {

            afficherProduits(produits);

        } else {

            const resultat = produits.filter(produit =>
                produit.categorie === categorie
            );

            afficherProduits(resultat);

        }

    });

});


// 5. GESTION DU PANIER ET DE LA COMMANDE

const panier = new Map();

function mettreAJourResumeCommande() {
    resumeCommande.innerHTML = "";

    let total = 0;
    let nombreArticles = 0;

    panier.forEach((quantite, id) => {
        const produit = produits.find(p => p.id === id);

        if (!produit) return;

        const sousTotal = produit.prix * quantite;
        total += sousTotal;
        nombreArticles += quantite;

        const ligne = document.createElement("li");
        ligne.textContent =
            `${produit.nom} × ${quantite} — ${sousTotal.toLocaleString("fr-FR")} FCFA`;
        resumeCommande.appendChild(ligne);
    });

    if (nombreArticles === 0) {
        const ligneVide = document.createElement("li");
        ligneVide.textContent = "Votre panier est vide.";
        resumeCommande.appendChild(ligneVide);
    }

    nombrePanier.textContent = nombreArticles;
    totalCommande.textContent = `${total.toLocaleString("fr-FR")} FCFA`;
}

function ajouterPanier(id) {

    const produit = produits.find(p => p.id === id);

    if (!produit) return;

    panier.set(id, (panier.get(id) || 0) + 1);
    mettreAJourResumeCommande();

    // MESSAGE DE NOTIFICATION

    document.getElementById("messageToast").textContent =
        produit.nom + " ajouté au panier !";

    // AFFICHAGE DU TOAST

    const toastElement =
        document.getElementById("notification");

    const toast =
        bootstrap.Toast.getOrCreateInstance(toastElement);

    toast.show();

}

formulaireCommande.addEventListener("submit", function(event) {
    event.preventDefault();

    const erreurCommande = document.getElementById("erreurCommande");
    const confirmationCommande = document.getElementById("confirmationCommande");
    erreurCommande.textContent = "";
    confirmationCommande.textContent = "";

    if (panier.size === 0) {
        erreurCommande.textContent =
            "Ajoutez au moins un article à votre panier avant de valider la commande.";
        return;
    }

    const lignesCommande = Array.from(panier.entries()).map(([id, quantite]) => {
        const produit = produits.find(p => p.id === id);
        const sousTotal = produit.prix * quantite;
        return `- ${produit.nom} x ${quantite} : ${sousTotal.toLocaleString("fr-FR")} FCFA`;
    });

    const donnees = new FormData(formulaireCommande);
    const total = Array.from(panier.entries()).reduce((somme, [id, quantite]) => {
        const produit = produits.find(p => p.id === id);
        return somme + produit.prix * quantite;
    }, 0);

    const message = [
        "Bonjour MIND-VEST, je souhaite valider cette commande :",
        "",
        ...lignesCommande,
        "",
        `Total : ${total.toLocaleString("fr-FR")} FCFA`,
        "",
        `Nom : ${donnees.get("nom")}`,
        `Téléphone : ${donnees.get("telephone")}`,
        `Adresse de livraison : ${donnees.get("adresse")}`,
        `Instructions : ${donnees.get("instructions") || "Aucune"}`
    ].join("\n");

    const lienWhatsApp =
        `https://wa.me/221785968951?text=${encodeURIComponent(message)}`;

    confirmationCommande.textContent =
        "Votre commande est préparée. Vérifiez et confirmez son envoi dans WhatsApp.";
    window.open(lienWhatsApp, "_blank", "noopener,noreferrer");

    panier.clear();
    mettreAJourResumeCommande();
});


// 6. AFFICHAGE INITIAL

mettreAJourResumeCommande();
afficherProduits(produits);
