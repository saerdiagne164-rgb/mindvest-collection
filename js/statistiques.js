const statistiques = {
    chiffreAffairesConfirme: 0,
    followers: 0,
    visitesSite: 0  ,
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
