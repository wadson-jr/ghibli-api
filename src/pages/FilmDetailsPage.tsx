import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Loader } from "../components/Loader";
import type { Film } from "../types/Film";

export const FilmDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchFilm = async () => {
      try {
        const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
        const data: Film = await res.json();
        setFilm(data);
      } catch (error) {
        console.error("Error fetching film details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFilm();
  }, [id]);

  if (loading) return <Loader />;
  if (!film) return <div>Film not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <div className="max-w-3xl bg-white rounded-2xl shadow-md p-6">
        <img
          src={film.movie_banner}
          alt={film.title}
          className="rounded-lg mb-4 w-full object-cover h-64"
        />
        <h2 className="text-3xl font-bold mb-2">{film.title}</h2>
        <p className="text-gray-600 mb-4">{film.description}</p>

        <ul className="text-gray-800 mb-4">
          <li>
            <strong>Diretor:</strong> {film.director}
          </li>
          <li>
            <strong>Produtor:</strong> {film.producer}
          </li>
          <li>
            <strong>Ano:</strong> {film.release_date}
          </li>
          <li>
            <strong>Rotten Tomatoes:</strong> {film.rt_score}
          </li>
        </ul>

        <Link to="/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Voltar</Link>
      </div>
    </div>
  );
};
