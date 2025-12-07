import { JSX, useState } from "react";
import { SingleApprovedGame } from "./SingleApproveGameForm.tsx"; // Component to find a game
import { UpdateApprovedGames } from "./UpdateApprovedGame.tsx"; // Component to update the game
import { SingleUnapprovedGame } from "./SingleUnapprovedGame.tsx";
import { UpdateUnapprovedGames } from "./UpdateUnapprovedGames.tsx";
import { Game } from "./Game.tsx";

function UpdateApprovedGameUI(): JSX.Element {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <div className="page-container">
      <h2 className="section-heading">Update an Approved Game</h2>

      <div className="card">
        <h3>Find a Game</h3>
        <SingleApprovedGame setFound={setSelectedGame} />
      </div>

      {selectedGame && (
        <div className="card">
          <h3>Update Game Details</h3>
          <UpdateApprovedGames game={selectedGame} />
        </div>
      )}
    </div>
  );
}

function UpdateUnapprovedGameUI(): JSX.Element {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <div className="page-container">
      <h2 className="section-heading">Update an Unapproved Game</h2>

      <div className="card">
        <h3>Find a Game</h3>
        {/* Assuming SingleUnapprovedGame will call setSelectedGame(game) when a game is selected */}
        <SingleUnapprovedGame setFound={setSelectedGame} />
      </div>

      {selectedGame && (
        <div className="card">
          <h3>Update Game Details</h3>
          <UpdateUnapprovedGames game={selectedGame} />
        </div>
      )}
    </div>
  );
}

export { UpdateApprovedGameUI, UpdateUnapprovedGameUI };
