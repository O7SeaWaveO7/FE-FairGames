import { JSX, useState } from "react";
import { SingleGenre } from "../GenreFolder/SingleGenreForm.tsx";
import { DisplayGenre } from "../DisplayInput.tsx";
import { Genre } from "../GenreFolder/AddGenreForm.tsx"


export function FindGenreUI(): JSX.Element { 
    const [found, setFound] = useState<Genre>(); 

    return(
        <div style = {{ display: "flex", flexDirection: "column", gap: "1rem"}}>
            <h2 className="section-heading" >Find Genre</h2>
            <div className="card">
                <SingleGenre setFound={setFound} />
            </div>
        

            {found && (
                <div className="card">
                    <DisplayGenre Genre={found} heading="The Genre is " />
                </div>
            )}
        </div>
    )
}