import { JSX, useState } from "react";
import { SingleApprovedGame } from "./SingleApproveGameForm.tsx";
import { SingleUnapprovedGame } from "./SingleUnapprovedGame.tsx";
import { DisplayGame } from "../DisplayInput.tsx";
import { Game } from "./Game.tsx";

function ReadSingleApproveGameUI(): JSX.Element {
  const [found, setFound] = useState<Game>();

  return (
    <div className="page-container">
      <h2 className="section-heading">Find a Game</h2>
      <div className="card">
        <SingleApprovedGame setFound={setFound} />
      </div>

      {found && (
        <div className="card">
          <DisplayGame Game={found} heading="The Found Game is" />
        </div>
      )}
    </div>
  );
}

function ReadSingleUnapproveGameUI(): JSX.Element {
  const [found, setFound] = useState<Game>();

  return (
    <div className="page-container">
      <h2 className="section-heading">Find a Game</h2>
      <div className="card">
        <SingleUnapprovedGame setFound={setFound} />
      </div>

      {found && (
        <div className="card">
          <DisplayGame Game={found} heading="The Found Game is" />
        </div>
      )}
    </div>
  );
}
export { ReadSingleApproveGameUI, ReadSingleUnapproveGameUI };
