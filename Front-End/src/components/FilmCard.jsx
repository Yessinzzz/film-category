import { Link } from "react-router-dom";
import "./FilmCard.css";

function FilmCard({ film }) {
  return (
    <article className="film-card">
      <img src={film.affiche} alt={film.titre} />
      <h3>{film.titre}</h3>
      <p>{film.genre} • {film.annee}</p>
      <p>⭐ {film.note}/10</p>
      <Link to={`/films/${film.id}`} className="btn">Voir les détails</Link>
    </article>
  );
}

export default FilmCard;