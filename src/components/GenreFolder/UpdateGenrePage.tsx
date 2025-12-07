import { JSX, useState } from "react";
import { UpdateGenreForm } from "./UpdateGenreForm";
import { DisplayGenre } from "../DisplayInput";
import { Genre } from "./AddGenreForm";

/**
 * A component that allows the user to update an existing Genre's details
 * and then displays the updated Genre information.
 *
 * This component uses the UpdateGenreForm to collect the new Genre details
 * and the DisplayGenre component to show the updated Genre information once it's successfully updated.
 *
 * @returns {JSX.Element} A JSX element that includes a form for updating a Genre and displays the updated Genre.
 */
function UpdateGenre(): JSX.Element {
  const [updated, setUpdated] = useState<Genre>();

  return (
    <div className="page-container">
      <h2 className="section-heading">Update an Existing Genre</h2>
      
      <div className="card">
        <UpdateGenreForm setUpdated={setUpdated} />
      </div>

      {updated && (
        <div className="card">
          <DisplayGenre Genre={updated} heading="The changed Genre is" />
        </div>
      )}
    </div>
  );
}

export { UpdateGenre };
