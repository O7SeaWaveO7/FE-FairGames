import { useEffect, useState } from "react";
import { JSX } from "react";
import { Game } from "./Game.tsx";
import { Genre } from "../GenreFolder/AddGenreForm.tsx";

function ApprovedGame(): JSX.Element {
  const [unapprovedGames, setUnapprovedGames] = useState<Game[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUnapprovedGames = async () => {
      try {
        const response = await fetch("http://localhost:1339/games/unapproved", {
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching games.");
          } else if (response.status === 500) {
            setError("Server error while fetching unapproved games.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching games.");
          }
          return;
        }
        const data = await response.json();
        setUnapprovedGames(data);
        setError(null);
      } catch (error: any) {
        console.error("Error fetching unapproved games:", error);
        setError(error.message || "Unknown error fetching unapproved games.");
      }
    };

    const fetchGenres = async () => {
      try {
        const response = await fetch("http://localhost:1339/genres", {
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching genres.");
          } else if (response.status === 500) {
            setError("Server error while fetching genres.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching genres.");
          }
          return;
        }
        const data = await response.json();
        setGenres(data);
        setError(null);
      } catch (error: any) {
        console.error("Error fetching genres:", error);
        setError(error.message || "Unknown error fetching genres.");
      }
    };

    fetchUnapprovedGames();
    fetchGenres();
  }, []);

  const handleApprove = async (gameId: string) => {
    try {
      const response = await fetch(
        `http://localhost:1339/games/approved/${gameId}`,
        {
          method: "POST",
          credentials: "include" as RequestCredentials,
        }
      );

      if (!response.ok) {
        if (response.status === 400) {
          setError("Invalid input. Could not approve game.");
        } else if (response.status === 500) {
          setError("Server error while approving game.");
        } else {
          const text = await response.text();
          setError(text || "Unexpected error while approving game.");
        }
        return;
      }

      setUnapprovedGames((prevGames) =>
        prevGames.filter((g) => g._id?.toString() !== gameId)
      );
      setError(null);
    } catch (error: any) {
      console.error("Error approving game:", error);
      setError(
        error.message || "Failed to approve the game. Please try again."
      );
    }
  };

  const handleDeny = async (gameId: string) => {
    try {
      const response = await fetch(
        `http://localhost:1339/games/unapproved/${gameId}`,
        {
          method: "DELETE",
          credentials: "include" as RequestCredentials,
        }
      );

      if (!response.ok) {
        if (response.status === 400) {
          setError("Invalid input. Could not deny game.");
        } else if (response.status === 500) {
          setError("Server error while denying game.");
        } else {
          const text = await response.text();
          setError(text || "Unexpected error while denying game.");
        }
        return;
      }

      setUnapprovedGames((prevGames) =>
        prevGames.filter((g) => g._id?.toString() !== gameId)
      );
      setError(null);
    } catch (error: any) {
      console.error("Error denying game:", error);
      setError(error.message || "Failed to deny the game. Please try again.");
    }
  };

  const getGenreNames = (genreIds: string[]): string => {
    return genreIds
      .map(
        (id) =>
          genres.find((genre) => genre._id?.toString() === id)?.name ||
          "Unknown"
      )
      .join(", ");
  };

  return (
    <div style={styles.container}>
      <h1>Unapproved Games</h1>
      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      <div style={styles.cardContainer}>
        {unapprovedGames.map((game) => (
          <div key={game._id?.toString()} style={styles.card}>
            <h3>{game.title}</h3>
            {typeof game.picture === "string" && (
              <img
                src={game.picture}
                alt={`${game.title} cover`}
                style={{ width: "100%", height: "auto", marginBottom: "10px" }}
              />
            )}
            <p>
              <strong>Publisher:</strong> {game.publisher}
            </p>
            <p>
              <strong>Developer:</strong> {game.developer}
            </p>
            <p>
              <strong>Published:</strong>{" "}
              {new Date(game.publicationDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Genres:</strong>{" "}
              {getGenreNames(game.genres.map((id) => id.toString()))}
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
            <div style={styles.buttonGroup}>
              <button
                style={styles.approveButton}
                onClick={() => handleApprove(game._id?.toString() || "")}
              >
                Approve
              </button>
              <button
                style={styles.denyButton}
                onClick={() => handleDeny(game._id?.toString() || "")}
              >
                Deny
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  cardContainer: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "20px",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    width: "300px",
    backgroundColor: "#7b1e3b",
  },
  buttonGroup: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
  },
  approveButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  denyButton: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default ApprovedGame;
