import { JSX } from "react";
import ApprovedGame from "./AddApprovedGames";

export function ApprovedGamesPage(): JSX.Element {
  return (
    <div
      style={{
        padding: "2rem",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Approve Or Deny Games
      </h1>
      <ApprovedGame />
    </div>
  );
}
