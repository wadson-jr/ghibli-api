import React from "react";
import type { Film } from "../types/Film";
import { Link } from "react-router";

interface FilmCardProps {
  film: Film;
}

export const FilmCard: React.FC<FilmCardProps> = ({ film }) => {
  return (
    <Link
      to={`/film/${film.id}`}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition transform hover:scale-105"
    >
      <img
        src={film.movie_banner}
        alt={film.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{film.title}</h2>
      </div>
    </Link>
  );
};
