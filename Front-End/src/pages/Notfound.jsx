import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <h1>404</h1>
      <p>Page introuvable</p>
      <Link to="/" className="btn">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;