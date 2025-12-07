import { JSX, useState, useEffect } from "react"; // Import useState and useEffect
import { Game } from "./Game.tsx"; // Assuming Game.tsx defines your Game interface
import "./ListGamesCss.css"; // Import the dedicated CSS file

interface Genre {
  _id: string;
  name: string;
}

export function ListGames({ games }: { games: Game[] }): JSX.Element {
  const [genreMap, setGenreMap] = useState<Record<string, string>>({}); // State to store the genre ID-to-Name map
  const [genresError, setGenresError] = useState<string | null>(null); // State for genre fetching errors
  const [genresLoading, setGenresLoading] = useState<boolean>(true); // State to indicate loading

  // Effect to fetch genres when the component mounts
  useEffect(() => {
    const fetchGenres = async () => {
      setGenresLoading(true);
      setGenresError(null);
      try {
        const response = await fetch("http://localhost:1339/genres", {
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          if (response.status === 400) {
            setGenresError("Invalid input while fetching genres.");
          } else if (response.status === 500) {
            setGenresError("Server error while fetching genres.");
          } else {
            const text = await response.text();
            setGenresError(text || "Unexpected error while fetching genres.");
          }
          return;
        }
        const data: Genre[] = await response.json();

        // Transform the array of genre objects into a mapping object (ID -> Name)
        const newGenreMap: Record<string, string> = {};
        data.forEach((genre) => {
          newGenreMap[genre._id] = genre.name;
        });
        setGenreMap(newGenreMap); // Store the mapping in state
      } catch (error: unknown) {
        console.error("Error fetching genres:", error);
        setGenresError(
          error instanceof Error
            ? error.message
            : "Unknown error fetching genres."
        );
      } finally {
        setGenresLoading(false); // Set loading to false once fetch is complete
      }
    };
    fetchGenres();
  }, []); // Empty dependency array means this effect runs only once on mount

  // Render logic
  return (
    <div className="game-list-container">
      {genresLoading && <p>Loading genres...</p>}
      {genresError && (
        <p className="error-message">Error loading genres: {genresError}</p>
      )}

      {games.length === 0 ? (
        <p>"Get All Games" to fetch the list.</p>
      ) : (
        games.map((game) => (
          <div
            key={game._id?.toString() || `unknown-id-${Math.random()}`} // Ensure a unique key
            className="game-item-card"
          >
            <h3>{game.title}</h3>
            <p>
              <strong>Publisher:</strong> {game.publisher}
            </p>
            <p>
              <strong>Developer:</strong> {game.developer}
            </p>
            <p>
              <strong>Publication Date:</strong>{" "}
              {new Date(game.publicationDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Genres:</strong>{" "}
              {/* Map genre IDs to names using the genreMap */}
              {/* Ensure genreMap is ready before attempting to map */}
              {genresLoading || genresError
                ? "Loading..." // Or handle as needed
                : game.genres
                    .map((genreId) => genreMap[genreId] || "Unknown Genre")
                    .join(", ")}
            </p>
            <p>
              <strong>Links:</strong>
            </p>
            <ul>
              {game.links.map((link, index) => (
                <li key={index}>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            {game.picture && (
              <img
                src={
                  typeof game.picture === "string" ? game.picture : undefined
                }
                alt={`${game.title} cover`}
                className="game-item-image"
              />
            )}
          </div>
        ))
      )}
    </div>
  );
}
