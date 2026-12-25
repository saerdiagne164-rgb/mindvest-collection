const statistiques = {
    chiffreAffairesConfirme: 65000,
    followers: 17005,
    visitesSite: 670,
    commandesConfirmees: 0
};

document.getElementById("chiffreAffaires").textContent =
    `${statistiques.chiffreAffairesConfirme.toLocaleString("fr-FR")} FCFA`;
document.getElementById("followers").textContent =
    statistiques.followers.toLocaleString("fr-FR");
document.getElementById("visitesSite").textContent =
    statistiques.visitesSite.toLocaleString("fr-FR");
document.getElementById("commandesConfirmees").textContent =
    statistiques.commandesConfirmees.toLocaleString("fr-FR");
