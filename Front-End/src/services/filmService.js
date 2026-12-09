
const API_URL = "http://localhost:3000/movies";

export async function getFilms() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Erreur lors du chargement des films");
  return await res.json();
}

export async function addFilm(film) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(film),
  });
  if (!res.ok) throw new Error("Erreur lors de l'ajout");
  return await res.json();
}

export async function updateFilm(id, film) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(film),
  });
  if (!res.ok) throw new Error("Erreur lors de la modification");
  return await res.json();
}

export async function deleteFilm(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Erreur lors de la suppression");
}
