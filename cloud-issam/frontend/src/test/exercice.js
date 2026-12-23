const tab = {
  nom: "",
  prenom: "",
  index: "",
};

const tableau = [];
let i = 0;
for (i = 0; i < 5; i++) {
  tab.nom = "mba";
  tab.prenom = "joseph";
  tab.index = `etudiant ${i}`;

  tableau[i + 1] = tab;
  console.log("ajout de ", i);
}

console.log("donner du tableau ", tableau);
