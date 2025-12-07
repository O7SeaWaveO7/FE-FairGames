import { AnyActionArg, FormEvent, JSX, useState } from "react";
import { Game } from "./Game.tsx";

export function DeleteApprovedGameForm({
  setDelete,
}: {
  setDelete: (val: Game) => void;
}): JSX.Element {
  const [title, setTitle] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setError(null); // Clear previous errors

    try {
      // Fetch the game by title
      const response = await fetch(
        `http://localhost:1339/games/approved/title/${title}`,
        { credentials: "include" as RequestCredentials }
      );

      if (!response.ok) {
        if (response.status === 400) {
          setError("Invalid input while fetching the game.");
        } else if (response.status === 500) {
          setError("Server error while fetching the game.");
        } else {
          const text = await response.text();
          setError(text || "Failed to fetch the game.");
        }
        return;
      }

      const game: Game = await response.json();

      // Delete the game using its ID
      const deleteResponse = await fetch(
        `http://localhost:1339/games/approved/${game._id}`,
        {
          method: "DELETE",
          credentials: "include" as RequestCredentials,
        }
      );

      if (!deleteResponse.ok) {
        if (deleteResponse.status === 400) {
          setError("Invalid input while deleting the game.");
        } else if (deleteResponse.status === 500) {
          setError("Server error while deleting the game.");
        } else {
          const text = await deleteResponse.text();
          setError(text || "Failed to delete the game.");
        }
        return;
      }

      setDelete(game); // Notify parent component
      alert(`Game "${game.title}" has been successfully deleted.`);
      setTitle(""); // Reset title input
      setError(null);
    } catch (err: any) {
      console.error("Error deleting game:", err);
      setError(err.message || "Failed to delete the game. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) setError(null); // Clear error when user types
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
    >
      <label htmlFor="name">Game Title</label>
      <input
        type="text"
        id="name"
        placeholder="Enter the game title..."
        value={title}
        onChange={handleChange}
        required
      />

      <button
        type="submit"
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "#f44336",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Delete Game
      </button>

      {error && <div style={{ color: "red" }}>{error}</div>}
    </form>
  );
}
