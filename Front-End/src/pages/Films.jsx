import { useState, useContext } from "react";
import { FilmContext } from "../context/FilmContext";
import { GENRES } from "../utils/validateFilm";
import FilmCard from "../components/FilmCard";
import "./Films.css";

function Films() {
  const { films, loading, error } = useContext(FilmContext);
  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("");

  if (loading) return <p className="page">Chargement des films...</p>;
  if (error) return <p className="page error">Erreur : {error}</p>;

  const filtres = films.filter(
    (f) =>
      f.titre.toLowerCase().includes(recherche.toLowerCase()) &&
      (genre === "" || f.genre === genre)
  );

  return (
    <section className="page">
      <h1>Liste des films</h1>

      <div className="filtres">
        <input
          type="text" placeholder="Rechercher par titre..."
          value={recherche} onChange={(e) => setRecherche(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">Tous les genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {filtres.length === 0 ? (
        <p>Aucun film trouvé.</p>
      ) : (
        <div className="grille">
          {filtres.map((f) => (
            <FilmCard key={f.id} film={f} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Films;