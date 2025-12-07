import { FormEvent, JSX, useRef, useState } from "react";
import { Game } from "./Game";

export function SingleApprovedGame({
  setFound,
}: {
  setFound: (val: Game) => void;
}): JSX.Element {
  const titleRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const title = titleRef.current?.value.trim();
    if (!title) return;

    setError(null); // Clear previous errors

    try {
      const response = await fetch(
        `http://localhost:1339/games/approved/title/${title}`,
        {
          credentials: "include" as RequestCredentials,
        }
      );

      if (!response.ok) {
        if (response.status === 400) {
          setError("Invalid input. Please check the game title.");
        } else if (response.status === 500) {
          setError("Server error. Please try again later.");
        } else {
          const result = await response.json();
          setError(result.message || "An unknown error occurred.");
        }
        return;
      }

      const result = await response.json();
      setFound(result);
    } catch (err) {
      console.error("[FORM] Network error:", err);
      setError(
        "Failed to connect to the server. Please check your network connection."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">Game title</label>
      <input
        type="text"
        id="title"
        placeholder="Enter a Game title..."
        ref={titleRef}
        required
      />
      <button type="submit">Search</button>

      {error && (
        <div style={{ color: "red", marginTop: "0.5rem" }}>{error}</div>
      )}
    </form>
  );
}
