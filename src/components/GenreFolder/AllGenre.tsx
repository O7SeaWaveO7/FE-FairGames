import { JSX, useState, useEffect } from "react"; // Import useEffect
import { ListGenre } from "./ListGenre";
import { Genre } from "./AddGenreForm"; // Assuming Genre interface is defined here

export function AllGenre(): JSX.Element {
  const [Genre, setGenre] = useState<Genre[]>([]);

  // Use useEffect to fetch genres when the component mounts
  useEffect(() => {
    callGetAllGenre(setGenre);
  }, []); // The empty dependency array ensures this runs only once on mount

  return (
    <>
      <ListGenre Genre={Genre} />
    </>
  );
}

async function callGetAllGenre(setGenre: (val: Genre[]) => void) {
  try {
    const response = await fetch("http://localhost:1339/genres", {
      method: "GET",
      credentials: "include" as RequestCredentials,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `Failed to fetch genres: ${response.status} ${response.statusText} - ${errorText}`
      );

      return;
    }

    const result = await response.json();
    setGenre(result);
  } catch (error) {
    console.error("Network or unexpected error when fetching genres:", error);
  }
}
