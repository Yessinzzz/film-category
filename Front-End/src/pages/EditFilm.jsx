import { useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/FilmForm";

function EditFilm() {
  const { id } = useParams();
  const { films, loading, modifierFilm } = useContext(FilmContext);
  const navigate = useNavigate();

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

  async function handleModifier(data) {
    await modifierFilm(film.id, { ...data, id: film.id });
    navigate(`/films/${film.id}`);
  }

  return (
    <section className="page">
      <h1>Modifier le film</h1>
      <FilmForm initialValues={film} onSubmit={handleModifier} submitLabel="Enregistrer" />
    </section>
  );
}

export default EditFilm;