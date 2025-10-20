const voiture = {
  marque: "jeep",
  modele: 77,
  annee: "2024",
};

console.log(
  "la marque de cette voiture est  : " +
    voiture.marque +
    ", annee : " +
    voiture.annee
);

voiture.annee = "2025";

console.log(
  "la marque de cette voiture est  : " +
    voiture.marque +
    ", annee : " +
    voiture.annee
);

voiture.couleur = "noir";

delete voiture.modele;
