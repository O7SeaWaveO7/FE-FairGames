import { JSX } from "react";
import { Genre } from "./AddGenreForm";
import "./AllGenreCss.css"; // Assuming this is your new, separate CSS for ListGenre

export function ListGenre({ Genre }: { Genre: Genre[] }): JSX.Element {
  return (
    <div className="page-container">
      <h2 className="heading-AllGenre">All Genres</h2>
      <div className="genre-card-container">
        {Genre.length === 0 ? (
          <p className="no-genres-message">No genres to display yet.</p>
        ) : (
          Genre.map((genre) => (
            <div className="genre-card" key={genre._id.toString()}>
              <h3>{genre.name}</h3>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
