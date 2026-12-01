// ===== PARTIE 1 : MANIPULATION DU DOM =====

// Les 3 hébergements : le même numéro d'index dans chaque tableau
const NOMS = ["Dortoir", "Chambre", "Chalet"];
const PRIX_NUITS = [25, 70, 150];
// 25€ Dortoir, 70€ Chambre, 150€ Chalet

let hebergement = 0;      // index de l'hébergement choisi (0 = Dortoir)
let nuits = 1;
const reservations = [];  // totaux des séjours réservés

// Écris ton code ci-dessous

const moins = document.querySelector("#moins");
const plus = document.querySelector("#plus");
const nuits_total = document.querySelector("#nuits");
const prixNuits = document.querySelector("#prix-nuit");
const prixTotal = document.querySelector("#prix");
const nomHebergement = document.querySelector("#hebergement");
const dortoir = document.querySelector("#dortoir");
const chambre = document.querySelector("#chambre");
const chalet = document.querySelector("#chalet");
const choix = document.querySelector(".choix");
const message = document.querySelector("#message");
const alerte = document.querySelector("#alerte");

choix.addEventListener("click", (event) => {
    if (event.target === dortoir) {
        hebergement = 0;
    }
    else if (event.target === chambre) {
        hebergement = 1;
    }
    else if (event.target === chalet) {
        hebergement = 2;
    }
    mettreAJour();
})

moins.addEventListener("click", () => {
    if (nuits > 1) {
        nuits = nuits - 1
        nuits_total.textContent = nuits
        mettreAJour();
    }

})

plus.addEventListener("click", () => {
    if (nuits < 14) {
        nuits = nuits + 1
        nuits_total.textContent = nuits
        mettreAJour();
    }

}
)

function mettreAJour() {
    let total = nuits * PRIX_NUITS[hebergement];
    if (nuits >= 7) {
        total = total * 0.9
        message.textContent = "Offre long séjour : -10 %";
        message.classList.add("promo");
    } else {
        message.textContent = "";
        message.classList.remove("promo");
    }
    if (nuits === 14) {
        alerte.textContent = "Maximum atteint : 14 nuits";
    } else {
        alerte.textContent = "";
    }

    nuits_total.textContent = nuits;
    prixNuits.textContent = PRIX_NUITS[hebergement];
    prixTotal.textContent = total;
    nomHebergement.textContent = NOMS[hebergement];
}
