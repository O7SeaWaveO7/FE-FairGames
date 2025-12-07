import { FormEvent, JSX, useState } from "react";
import { ObjectId } from "bson";
import "../InputCSS.css"; // Import the shared CSS file

interface Genre {
  _id: ObjectId;
  name: string;
}

function AddGenre({
  setAdded,
}: {
  setAdded: (val: Genre) => void;
}): JSX.Element {
  const [name, setName] = useState<string>("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const requestOptions = {
      method: "POST",
      credentials: "include" as RequestCredentials,
      body: JSON.stringify({ name }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    };

    try {
      const response = await fetch(
        "http://localhost:1339/genres",
        requestOptions
      );
      const result = await response.json();

      console.log("[FORM] Successfully added genre: ", result);
      setAdded(result);
      setName(""); // Clear the input field after successful submission
    } catch (error) {
      console.error("[FORM] Error adding genre: ", error);
      // Add error state/display for user feedback
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      {" "}
      {/* Use shared class */}
      <div className="form-group">
        {" "}
        {/* Group label and input */}
        <label htmlFor="genre-name" className="form-label">
          Genre Name
        </label>{" "}
        {/* Use shared class */}
        <input
          type="text"
          id="genre-name"
          placeholder="Enter genre name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input"
          required
        />
      </div>
      <button type="submit" className="form-button">
        {" "}
        {/* Use shared class */}
        Add Genre
      </button>
    </form>
  );
}

export { AddGenre };
export type { Genre };
