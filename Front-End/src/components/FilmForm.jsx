import { useState } from "react";
import { GENRES, validateFilm } from "../utils/validateFilm";
import "./FilmForm.css";

const VIDE = {
  titre: "", realisateur: "", genre: "",
  annee: "", duree: "", note: "", affiche: "",
};

function FilmForm({ initialValues = VIDE, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validateFilm(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      setServerError("");
      await onSubmit({
        ...values,
        titre: values.titre.trim(),
        realisateur: values.realisateur.trim(),
        annee: Number(values.annee),
        duree: Number(values.duree),
        note: Number(values.note),
      });
    } catch (err) {
      setServerError(err.message);
    }
  }

  function champ(name, label, type = "text") {
    return (
      <div className="champ">
        <label htmlFor={name}>{label}</label>
        <input
          id={name} name={name} type={type}
          step={name === "note" ? "0.1" : undefined}
          value={values[name]} onChange={handleChange}
        />
        {errors[name] && <p className="error">{errors[name]}</p>}
      </div>
    );
  }

  return (
    <form className="film-form" onSubmit={handleSubmit} noValidate>
      {champ("titre", "Titre")}
      {champ("realisateur", "Réalisateur")}

      <div className="champ">
        <label htmlFor="genre">Genre</label>
        <select id="genre" name="genre" value={values.genre} onChange={handleChange}>
          <option value="">-- Choisir --</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        {errors.genre && <p className="error">{errors.genre}</p>}
      </div>

      {champ("annee", "Année", "number")}
      {champ("duree", "Durée (minutes)", "number")}
      {champ("note", "Note (0 à 10)", "number")}
      {champ("affiche", "URL de l'affiche")}

      {serverError && <p className="error">{serverError}</p>}
      <button type="submit" className="btn">{submitLabel}</button>
    </form>
  );
}

export default FilmForm;