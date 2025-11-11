import { Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import { FilmDetailsPage } from "./pages/FilmDetailsPage";
import { BrowserRouter } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/film/:id" element={<FilmDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
