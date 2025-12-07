import { JSX, useState } from "react"; 
import { DeleteGenreForm } from "./DeleteGenreForm.tsx";
import { Genre } from "./AddGenreForm.tsx";
import { DisplayGenre } from "../DisplayInput.tsx";


/**
 * Component that allows the user to delete a Genre by submitting the name and rating.
 * It renders a form for deleting a movie and displays the deleted movie's information 
 * once the deletion is successful.
 *
 * @returns {JSX.Element} A JSX element that displays the delete movie form and 
 * the information of the deleted movie.
 */
export function DeleteGenreUI() : JSX.Element { 
    const [deleted, setDelete] = useState<Genre>(); 

    return (
        <div className="page-container">
            <h2 className="section-heading">Delete a Genre</h2>
            <div className="card">
                <DeleteGenreForm setDelete={setDelete} />
            </div>
            {deleted && (
                <div className="card">
                    <DisplayGenre Genre={deleted} heading="The Deleted Genre is" />
                </div>
            )}
        </div>
    );
}