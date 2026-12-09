import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/FilmForm";

function AddFilm() {
  const { ajouterFilm } = useContext(FilmContext);
  const navigate = useNavigate();

  async function handleAjouter(film) {
    await ajouterFilm(film);
    navigate("/films");
  }

  return (
    <section className="page">
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleAjouter} submitLabel="Ajouter" />
    </section>
  );
}

export default AddFilm;