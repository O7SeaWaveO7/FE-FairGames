import { useState, JSX } from "react";
import { DeleteApprovedGameForm } from "./DeleteApprovedGame";
import { DeleteUnapprovedGameForm } from "./DeleteUnapporvedGame.tsx";
import { Game } from "./Game.tsx";

function DeleteApprovedGameUI(): JSX.Element {
  const [deletedGame, setDeletedGame] = useState<Game | null>(null); // State to track the deleted game

  return (
    <div className="page-container">
      <h2 className="section-heading">Delete an Approved Game</h2>
      <div className="card">
        <DeleteApprovedGameForm setDelete={setDeletedGame} />
      </div>

      {deletedGame && (
        <div className="card">
          <h3>The Deleted Game is:</h3>
          <p>
            <strong>Title:</strong> {deletedGame.title}
          </p>
        </div>
      )}
    </div>
  );
}

function DeleteUnapprovedGameUI(): JSX.Element {
  const [deletedGame, setDeletedGame] = useState<Game | null>(null); // State to track the deleted game

  return (
    <div className="page-container">
      <h2 className="section-heading">Delete an Approved Game</h2>
      <div className="card">
        <DeleteUnapprovedGameForm setDelete={setDeletedGame} />
      </div>

      {deletedGame && (
        <div className="card">
          <h3>The Deleted Game is:</h3>
          <p>
            <strong>Title:</strong> {deletedGame.title}
          </p>
        </div>
      )}
    </div>
  );
}

export { DeleteApprovedGameUI, DeleteUnapprovedGameUI };
