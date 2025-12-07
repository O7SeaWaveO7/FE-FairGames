import { FormEvent, JSX, useState } from "react";
import { Genre } from "./AddGenreForm.tsx";
import "../InputCSS.css"; // Assuming this is your SharedFormStyles.css

export function DeleteGenreForm({
  setDelete,
}: {
  setDelete: (val: Genre) => void;
}): JSX.Element {
  const [name, setName] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      console.warn("Genre name is required for deletion.");
      return;
    }

    const requestOptions = {
      method: "DELETE",
      credentials: "include" as RequestCredentials,
      body: JSON.stringify({ name: trimmedName }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    };

    try {
      const response = await fetch(
        `http://localhost:1339/genres/${trimmedName}`,
        requestOptions
      );

      if (response.ok) {
        const result = await response.json();
        console.log("[FORM] Successfully deleted genre: ", result);
        setDelete(result);
        setName(""); // Clear the input field on successful deletion
      } else {
        const errorResult = await response.json();
        console.error("[FORM] Error deleting genre: ", errorResult);
      }
    } catch (error) {
      console.error(
        "[FORM] Network or unexpected error deleting genre: ",
        error
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label htmlFor="delete-genre-name" className="form-label">
          Name
        </label>
        <input
          type="text"
          id="delete-genre-name"
          placeholder="Name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input"
          required
        />
      </div>
      <button
        type="submit"
        className="form-button"
        disabled={!name.trim()} // Disable button if name is empty
      >
        Delete Genre
      </button>
    </form>
  );
}
