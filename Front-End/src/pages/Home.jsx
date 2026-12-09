import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page">
      <h1>🎬 CinéCatalogue</h1>
      <p>Gérez votre catalogue de films : consultez, recherchez, ajoutez, modifiez et supprimez.</p>
      <Link to="/films" className="btn">Découvrir les films</Link>
    </section>
  );
}

export default Home;