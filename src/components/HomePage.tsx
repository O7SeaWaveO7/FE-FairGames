// components/HomePage.tsx
import { JSX } from "react";
import { DisplayGames } from "./HomePageDisplayGame.tsx";

function HomePage(): JSX.Element {
  return (
    <div>
      <main
        style={{
          padding: "2rem",
          color: "#ffff",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <DisplayGames />
      </main>
    </div>
  );
}

export default HomePage;
