import { useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import "./FilmDetails.css";

function FilmDetails() {
  const { id } = useParams();
  const { films, loading, supprimerFilm } = useContext(FilmContext);
  const navigate = useNavigate();
  const [erreur, setErreur] = useState("");

  if (loading) return <p className="page">Chargement...</p>;

  const film = films.find((f) => String(f.id) === id);
  if (!film) {
    return (
      <section className="page">
        <h2>Film introuvable</h2>
        <Link to="/films">← Retour à la liste</Link>
      </section>
    );
  }

  async function handleSupprimer() {
    if (!window.confirm("Supprimer ce film ?")) return;
    try {
      await supprimerFilm(film.id);
      navigate("/films");
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
    <section className="page details">
      <Link to="/films">← Retour à la liste</Link>
      <h1>{film.titre}</h1>
      <img src={film.affiche} alt={film.titre} />
      <p><strong>Réalisateur :</strong> {film.realisateur}</p>
      <p><strong>Genre :</strong> {film.genre}</p>
      <p><strong>Année :</strong> {film.annee}</p>
      <p><strong>Durée :</strong> {film.duree} min</p>
      <p><strong>Note :</strong> ⭐ {film.note}/10</p>

      {erreur && <p className="error">{erreur}</p>}
      <div className="actions">
        <Link to={`/films/modifier/${film.id}`} className="btn">Modifier</Link>
        <button className="btn danger" onClick={handleSupprimer}>Supprimer</button>
      </div>
    </section>
  );
}

export default FilmDetails;