import { FormEvent, JSX, useState } from "react";
import { Genre } from "./AddGenreForm.tsx"; // Ensure Genre interface is correctly imported
import { useNavigate } from "react-router-dom";
import "../InputCSS.css"; // Assuming this is your SharedFormStyles.css

export function SingleGenre({
  setFound,
}: {
  setFound: (val: Genre) => void;
}): JSX.Element {
  const [name, setName] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    try {
      const response = await fetch(
        `http://localhost:1339/genres/${trimmedName}`,
        {
          method: "GET",
          credentials: "include" as RequestCredentials,
        }
      );
      const result = await response.json();

      if (response.status === 400) {
        navigate("/usererror", { state: { errorMessage: result } });
      } else if (response.status === 500) {
        navigate("/systemerror", { state: { errorMessage: result } });
      } else {
        setFound(result);
        // Optionally, clear the input after a successful search
        setName("");
      }
    } catch (err) {
      console.error("[FORM] Network or unexpected error:", err);
      navigate("/systemerror", {
        state: { errorMessage: `Failed to connect to server. ${err}` },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      {" "}
      {/* Apply the shared form container class */}
      <div className="form-group">
        {" "}
        {/* Group label and input */}
        <label htmlFor="search-genre-name" className="form-label">
          Search Genre
        </label>{" "}
        {/* Apply shared label class, unique ID */}
        <input
          type="text"
          id="search-genre-name" // Use a unique ID for this specific input
          placeholder="Enter a genre..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input" // Apply the shared input class
          required
        />
      </div>
      <button type="submit" className="form-button">
        {" "}
        {/* Apply the shared button class */}
        Search
      </button>
    </form>
  );
}
