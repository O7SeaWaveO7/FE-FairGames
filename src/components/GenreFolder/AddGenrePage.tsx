import { JSX, useState } from "react";
import { AddGenre } from "./AddGenreForm.tsx";
import { DisplayGenre } from "../DisplayInput.tsx";
import { Genre } from "./AddGenreForm.tsx";

export function AddGenreUI(): JSX.Element {
  const [added, setAdded] = useState<Genre>();

  return (
    <div className="AddGenre-container">
      <h2 className="AddGenre-section-heading">Add a New Genre</h2>
      <div className="genre-">
        <AddGenre setAdded={setAdded} />
      </div>
      {added && (
        <div className="card">
          <DisplayGenre Genre={added} heading="Added Genre" />
        </div>
      )}
    </div>
  );
}
