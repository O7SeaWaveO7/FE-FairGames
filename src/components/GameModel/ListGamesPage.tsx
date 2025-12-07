import { JSX, useState, useEffect } from "react";
import { ListGames } from "./ListGames.tsx";
import { Game } from "./Game.tsx";

function AllApprovedGamesUI(): JSX.Element {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchApprovedGames() {
      try {
        setError(null); // clear previous errors
        const response = await fetch("http://localhost:1339/games/approved", {
          credentials: "include" as RequestCredentials,
        });

        if (!response.ok) {
          throw new Error(
            `Error fetching approved games: ${response.statusText}`
          );
        }
        const result = await response.json();
        setGames(result);
      } catch (err: any) {
        console.error("[FORM] Network error:", err);
        setError(
          "Failed to connect to the server. Please check your network connection."
        );
      }
    }
    fetchApprovedGames();
  }, []);

  return (
    <>
      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
      )}
      <ListGames games={games} />
    </>
  );
}

function AllUnapprovedGamesUI(): JSX.Element {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUnapprovedGames() {
      try {
        setError(null);
        const response = await fetch("http://localhost:1339/games/unapproved", {
          credentials: "include" as RequestCredentials,
        });

        if (!response.ok) {
          throw new Error(
            `Error fetching unapproved games: ${response.statusText}`
          );
        }
        const result = await response.json();
        setGames(result);
      } catch (err: any) {
        console.error("[FORM] Network error:", err);
        setError(
          "Failed to connect to the server. Please check your network connection."
        );
      }
    }
    fetchUnapprovedGames();
  }, []);

  return (
    <>
      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
      )}
      <ListGames games={games} />
    </>
  );
}

export { AllApprovedGamesUI, AllUnapprovedGamesUI };
