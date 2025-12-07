import { JSX } from "react";
import { Genre } from "../components/GenreFolder/AddGenreForm.tsx";
import { Game } from "../components/GameModel/Game.tsx";

function DisplayGenre(props: {
  Genre: Genre | undefined;
  heading: string;
}): JSX.Element {
  return (
    <>
      {props.Genre ? (
        <>
          <h1>{props.heading}</h1>
          <h1>Name: {props.Genre?.name}</h1>
        </>
      ) : (
        <h1>No Genre Added</h1>
      )}
    </>
  );
}

function DisplayGame(props: {
  Game: Game | undefined;
  heading: string;
}): JSX.Element {
  return (
    <>
      {props.Game ? (
        <>
          <h1>{props.heading}</h1>
          <h1>Name: {props.Game?.title}</h1>
        </>
      ) : (
        <h1>No Game Added</h1>
      )}
    </>
  );
}

export { DisplayGenre, DisplayGame };
