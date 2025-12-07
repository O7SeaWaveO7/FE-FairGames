import { FormEvent, JSX, useState } from "react";
import { Genre } from "./AddGenreForm";
import "../InputCSS.css";

export function UpdateGenreForm({
  setUpdated,
}: {
  setUpdated: (val: Genre) => void;
}): JSX.Element {
  const [oldName, setOldName] = useState<string>("");
  const [newName, setNewName] = useState<string>("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const trimmedOldName = oldName.trim();
    const trimmedNewName = newName.trim();

    if (!trimmedOldName || !trimmedNewName) {
      return;
    }

    const requestOptions = {
      method: "PUT",
      credentials: "include" as RequestCredentials,
      body: JSON.stringify({
        name: trimmedOldName,
        newName: trimmedNewName,
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    };

    try {
      const response = await fetch(
        `http://localhost:1339/genres/${trimmedOldName}`,
        requestOptions
      );

      if (response.ok) {
        const result = await response.json();
        console.log("[FORM] Successfully updated genre: ", result);
        setUpdated(result);
        setOldName("");
        setNewName("");
      } else {
        const errorResult = await response.json();
        console.error("[FORM] Error updating genre: ", errorResult);
      }
    } catch (error) {
      console.error(
        "[FORM] Network or unexpected error updating genre: ",
        error
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label htmlFor="oldName" className="form-label">
          Current Name
        </label>
        <input
          type="text"
          id="oldName"
          placeholder="Current Name..."
          value={oldName}
          onChange={(e) => setOldName(e.target.value)}
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="newName" className="form-label">
          New Name
        </label>
        <input
          type="text"
          id="newName"
          placeholder="New Name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="form-input"
          required
        />
      </div>

      <button
        type="submit"
        className="form-button"
        disabled={!oldName.trim() || !newName.trim()}
      >
        Update Genre
      </button>
    </form>
  );
}
