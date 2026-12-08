export const GENRES = [
  "Science-fiction", "Action", "Drame", "Comédie",
  "Thriller", "Horreur", "Animation", "Aventure",
];

export function validateFilm(f) {
  const errors = {};
  const anneeMax = new Date().getFullYear();
  const annee = Number(f.annee);
  const duree = Number(f.duree);
  const note = Number(f.note);

  if (!String(f.titre).trim()) errors.titre = "Le titre est obligatoire";
  if (!String(f.realisateur).trim()) errors.realisateur = "Le réalisateur est obligatoire";
  if (!f.genre) errors.genre = "Choisissez un genre";

  if (f.annee === "" || isNaN(annee) || annee < 1888 || annee > anneeMax)
    errors.annee = `L'année doit être entre 1888 et ${anneeMax}`;
  if (f.duree === "" || isNaN(duree) || duree <= 0)
    errors.duree = "La durée doit être un nombre positif";
  if (f.note === "" || isNaN(note) || note < 0 || note > 10)
    errors.note = "La note doit être entre 0 et 10";

  try {
    const url = new URL(f.affiche);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
  } catch {
    errors.affiche = "Entrez une URL d'image valide";
  }
  return errors;
}