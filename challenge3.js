// 1

const entreprise = {
  adresse: {
    rue: "uy99",
    ville: "torino",
    codePostal: "87809",
  },
};

const ville = entreprise.adresse.ville;
console.log(ville);

//2

const produits = {
  nom: "pc-hp",
  prix: "3000",
  quantite: "20",
};

const stock = produits.prix * produits.quantite;
console.log(stock);

//3

class Animal {
  constructor(nom, type) {
    this.nom = nom;
    this.type = type;
  }

  parler() {
    console.log("huf , huf !!!");
  }
}
const chien = new Animal();
chien.parler();

//4

const employes = [
  { nom: "jak", age: 34, salaire: 4000 },
  { nom: "andre", age: 30, salaire: 2000 },
  { nom: "marcus", age: 40, salaire: 3500 },
];

const e = [];
for (let i = 0; i < employes.length; i++) {
  if (employes[i].salaire > 3000) {
    e.push(employes[i].nom);
  }
}

console.log(e);

function cloner(obj) {
  return structuredClone(obj);
}

console.log(cloner(employes));
