//1
const etudiant = {
  nom: "mohammed",
  age: 17,
  sePresenter: function () {
    console.log(
      "Bonjour , je m'appelle  " + this.nom + " et j'ai " + this.age + " ans"
    );
  },
};

etudiant.sePresenter();

//2
const personne = {
  nom: "mohammed",
  prenom: "mohammadi",
  age: 17,
};

for (key in personne) {
  console.log(key + " =====>" + personne[key]);
}

//3
const classe = {
  etudiants: ["charaf", "samir", "mark", "jhon"],
  afficherEtudiants: function () {
    for (let i = 0; i < this.etudiants.length; i++) {
      console.log(this.etudiants[i]);
    }
  },
};

classe.afficherEtudiants();

//4

const livres = [
  { titre: "t1", auteur: "a1", annee: "2000" },
  {
    titre: "t2",
    auteur: "a2",
    annee: "2001",
  },
  { titre: "t3", auteur: "a3", annee: "2002" },

  //5
  function rouverLivre(t) {
    for (let i = 0; i < livres.length; i++) {
      if (livres[i].titre == t) {
        return livres[i];
      }
    }
  },
];
for (let i = 0; i < livres.length; i++) {
  console.log(livres[i].titre);
}

//5
console.log(livres[livres.length - 1]("t1"));
