import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { FilmProvider } from "./context/FilmProvider";

function App() {
  return (
    <FilmProvider>
      <BrowserRouter>
        <Header />
         <Navbar />
        <Routes>
          <Route path="/films" element={<Films />} />
          <Route path="/films/ajouter" element={<AddFilm />} />
          <Route path="/films/modifier/:id" element={<EditFilm />} />
          <Route path="/films/:id" element={<FilmDetails />} />
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </FilmProvider>
  );
}

export default App;