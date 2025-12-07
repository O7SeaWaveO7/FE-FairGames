import { JSX } from "react";
import "./AboutUsCss.css";

export default function AddReviewPage(): JSX.Element {
  return (
    <div className="container">
      <h1 className="website-title">About FairGames</h1>

      <p className="about-us-text">
        FairGames is your go to platform for honest, community-driven video game
        reviews. Whether you're a casual gamer, a critic or a developer, our
        mission is to promote fairness and fun in the world of gaming.
      </p>
    </div>
  );
}
