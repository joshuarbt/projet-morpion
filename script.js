console.log("Script chargé avec succès");

let btn = document.querySelector("#btn");
let actu = document.querySelector("#actu");
let cases = document.querySelectorAll(".case");
let joueur = "X";
let jeuFini = false;

actu.textContent = "Au tour du joueur " + joueur;

const gagner = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cases.forEach((caseElement, index) => {
    caseElement.addEventListener("click", () => {
        if (caseElement.textContent === "" && !jeuFini) {
            caseElement.textContent = joueur;
            caseElement.classList.add(joueur);
        };

        if (verif()) {
            actu.textContent = "Le joueur " + joueur + " a gagné !";
            jeuFini = true;
            return;
        }
        if (egalite()) {
            actu.textContent = "Égalité !";
            jeuFini = true;
            return;
        }

        // changer de joueur
        joueur = joueur === "X" ? "O" : "X"; // si joueur est X alors O sinon X
        actu.textContent = "Au tour du joueur " + joueur;
    });
});

// actu.textContent = "le joueur " + joueur + " à gagner !";

// fonction qui verifie si un joueur a gagné
function verif () {
    // vérifie si gagner en partiellement valide (au moins 1 des combinaison de la liste 'de toute facon pas possible den avoir plus')
    return gagner.some(combinaison => {
        // vérifer que tous les cases de la combinaise sont valide
        return combinaison.every(index => {
            // verifier que la case est égale au joueur courant
            return cases[index].textContent === joueur;
        });
    });
};

// fonction qui verifie si il y a égalité
function egalite () {
    // vérifie toutes les cases
    return[...cases].every(caseElement => {
        // verifier que la case n'est pas vide
        return caseElement.textContent !== "";
    });
}

// bouton de réinitialisation
btn.addEventListener("click", () => {
    //chaque case redevient vide (contenu et classe)
    cases.forEach(caseElement => {
        caseElement.textContent = "";
        caseElement.classList.remove("X");
        caseElement.classList.remove("O");
    });
    // réinitialisation le joueur courant et le message de départ
    joueur = "X";
    actu.textContent = "Au tour du joueur " + joueur;
    jeuFini = false;
});