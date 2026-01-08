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

        joueur = joueur === "X" ? "O" : "X";
        actu.textContent = "Au tour du joueur " + joueur;
    });
});

// actu.textContent = "le joueur " + joueur + " à gagner !";


function verif () {
    return gagner.some(combinaison => {
        return combinaison.every(index => {
            return cases[index].textContent === joueur;
        });
    });
};

function egalite () {
    return[...cases].every(caseElement => {
        return caseElement.textContent !== "";
    });
}

btn.addEventListener("click", () => {
    cases.forEach(caseElement => {
        caseElement.textContent = "";
        caseElement.classList.remove("X");
        caseElement.classList.remove("O");
    });
    joueur = "X";
    actu.textContent = "Au tour du joueur " + joueur;
    jeuFini = false;
});