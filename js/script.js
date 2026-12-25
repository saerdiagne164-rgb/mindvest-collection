// 1. TABLEAU DES PRODUITS

const produits = [
    {
        id: 1,
        nom: "Tee-shirt Essentiel",
        categorie: "Tee-shirt",
        description: "Une coupe incontournable, douce et facile à porter au quotidien.",
        prix: 8000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 2,  
        nom: "Tee-shirt Ambition",
        categorie: "Tee-shirt",
        description: "Une pièce affirmée pour celles et ceux qui voient grand.",
        prix: 8500,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700"
    },
    {
        id: 3,
        nom: "Tee-shirt Discipline",
        categorie: "Tee-shirt",
        description: "Un essentiel confortable inspiré par la constance et l'action.",
        prix: 8500,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700"
    },
    {
        id: 4,
        nom: "Bonnet Signature",
        categorie: "Bonnet",
        description: "Une maille douce et un style sobre pour les journées fraîches.",
        prix: 5000,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=700"
    },
    {
        id: 5,
        nom: "Bonnet Focus",
        categorie: "Bonnet",
        description: "Le détail pratique qui complète votre tenue avec caractère.",
        prix: 5500,
        image: "https://images.unsplash.com/photo-1516641051054-9df6f2d3f0c3?w=700"
    },
    {
        id: 6,
        nom: "Bonnet Héritage",
        categorie: "Bonnet",
        description: "Une silhouette intemporelle pensée pour durer saison après saison.",
        prix: 5500,
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=700"
    },
    {
        id: 7,
        nom: "Sweat-shirt Essentiel",
        categorie: "Sweat-shirt",
        description: "Confort douillet et lignes épurées pour un quotidien actif.",
        prix: 14000,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 8,
        nom: "Sweat-shirt Vision",
        categorie: "Sweat-shirt",
        description: "Une coupe confortable pour garder le cap et affirmer votre vision.",
        prix: 15000,
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700"
    },
    {
        id: 9,
        nom: "Sweat-shirt Oversize",
        categorie: "Sweat-shirt",
        description: "Un volume ample et moderne, idéal pour un look décontracté.",
        prix: 16000,
        image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=700"
    },
    {
        id: 10,
        nom: "Pack complet MIND-VEST",
        categorie: "Pack",
        description: "Le tee-shirt, le bonnet et le sweat-shirt réunis à prix avantageux.",
        prix: 27000,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"
    }
];


// 2. SELECTION DES ELEMENTS HTML

const listeProduits = document.getElementById("listeProduits");

const nombrePanier = document.getElementById("nombrePanier");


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


// 5. GESTION DU PANIER

let panier = 0;

function ajouterPanier(id) {

    const produit = produits.find(p => p.id === id);

    if (!produit) return;

    panier++;

    nombrePanier.textContent = panier;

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


// 6. AFFICHAGE INITIAL

afficherProduits(produits);
