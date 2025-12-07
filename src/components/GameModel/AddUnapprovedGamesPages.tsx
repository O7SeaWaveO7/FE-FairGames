import { AddUnapprovedGame } from "./AddUnapprovedGame";
import { JSX } from "react";

function AddUnapporvedGameUI(): JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#1e3a5f",
        color: "#fff",
        padding: "2rem",
      }}
    >
      <h1 style={{ marginBottom: "2rem" }}>Submit a Game</h1>
      <h3>
        Add a game in the browsing so others can review. Admin will process this
        soon.
      </h3>
      <AddUnapprovedGame />
    </div>
  );
}

function AdminUnapporvedGameUI(): JSX.Element {
  return (
    <div className="page-container">
      <h2 className="section-heading">Add an Unapproved Game</h2>
      <div className="card">
        <AddUnapprovedGame />
      </div>
    </div>
  );
}

export { AddUnapporvedGameUI, AdminUnapporvedGameUI };
