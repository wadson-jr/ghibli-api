import React, { useEffect, useState } from "react";
import { FilmCard } from "../components/FilmCard";
import { Loader } from "../components/Loader";
import type { Film } from "../types/Film";

export const HomePage: React.FC = () => {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const res = await fetch("https://ghibliapi.vercel.app/films");
        const data: Film[] = await res.json();
        const sorted = data.sort((a, b) => a.title.localeCompare(b.title));
        setFilms(sorted.slice(0, 10));
      } catch (error) {
        console.error("Error fetching films:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFilms();
  }, []);
  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        {" "}
        Lista de filmes do Studio Ghibli
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </div>
  );
};
