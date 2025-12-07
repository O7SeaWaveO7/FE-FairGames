import { useState, useEffect, useContext } from "react";
import { Game } from "../GameModel/Game.tsx";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Rating } from "react-simple-star-rating";
import React from "react";
import "./AddReviewCSS.css";
import { LoginContext } from "../../App"; // Ensure this path is correct

export default function AddReview() {
  const { gameId } = useParams<{ gameId: string }>();
  const [game, setGame] = useState<Game | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [update, setUpdate] = useState(false);
  const navigate = useNavigate();

  const { user, isLoggedIn } = useContext(LoginContext);
  const username = user.username; // Get username directly from context

  useEffect(() => {
    if (!isLoggedIn) {
      setError("You must be logged in to add a review.");
      // Optionally, redirect to login page after a short delay or immediately
      // navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(
          `http://localhost:1339/games/approved/${gameId}`,
          {
            credentials: "include",
          }
        );
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching game.");
          } else if (response.status === 500) {
            setError("Server error while fetching game.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching game.");
          }
          return;
        }
        const data = await response.json();
        setGame(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error fetching game.");
        }
      }
    };
    fetchGame();
  }, [gameId]);

  useEffect(() => {
    const fetchUserReview = async () =>{
      if (!isLoggedIn || !username || !gameId) return;
      try{
        const queryParams = new URLSearchParams({
          username,
          gameId
        }).toString();

        const response = await fetch(
          `http://localhost:1339/reviews/user-review?${queryParams}`,
          {
            method: "GET",
            credentials: "include" as RequestCredentials,
          }
        );

        if(response.ok){
          const data = await response.json();
          setReview(data.description || "");
          setRating(data.rating || 0);
          setUpdate(true);
        }else{
          setUpdate(false);
          setReview("");
          setRating(0);

        }
      }catch{
        setUpdate(false);
        setReview("");
        setRating(0);
      }
    };
    fetchUserReview();
  }, [isLoggedIn, username, gameId]);

  const handleSubmit = async (e: React.FormEvent) =>{
    e.preventDefault();
    setError(null);
    setSuccess(null);

  if (!isLoggedIn || !username) {
    setError("You must be logged in to post a review.");
    return;
  }

  try{
    const response = await fetch("http://localhost:1339/reviews", {
      method: update ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        description: review,
        rating,
        gameId,
        username,
      }),
    });

    if(!response.ok){
      const errorText = await response.text();
      setError(`Failed to ${update ? "update" : "post"} review: ${response.status} ${errorText}`);
      return;
    }

    setSuccess(`Successfully ${update ? "updated" : "posted"} review!`);
    
    setTimeout(() => {
      navigate(`/games/${gameId}`);
    }, 800);
  } catch (error){
    setError(`Failed to ${update ? "update" : "post"} review. ${error instanceof Error ? error.message : ""}`);
  }
};

  const handleRating = (rate: number) => {
    setRating(rate);
  };
  const onPointerEnter = () => {};
  const onPointerLeave = () => {};
  const onPointerMove = (value: number, index: number) => {};

  return (
    <div className="add-review-root">
      <div className="add-review-box">
        <form className="add-review-form" onSubmit={handleSubmit}>
          <h2 className="add-review-title">Write a Review</h2>
          <div className="add-review-row">
            <div className="add-review-game">
              <img
                src={game?.picture}
                alt={game?.title}
                className="add-review-img"
              />
              <div className="add-review-game-title">{game?.title}</div>
            </div>
            <div className="add-review-rating-col">
              <div className="App">
                <Rating
                  onClick={handleRating}
                  onPointerEnter={onPointerEnter}
                  onPointerLeave={onPointerLeave}
                  onPointerMove={onPointerMove}
                  initialValue={rating} // Added initialValue to reflect current rating
                />
              </div>

              <p className="add-review-subtitles">Your rating: {rating}</p>
              <label className="add-review-subtitles">Review</label>

              <textarea
                className="add-review-textarea"
                placeholder="Write your review about this game"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                rows={4}
              />
              <div className="display-buttons">
              <button className="add-review-post-btn" type="submit">
                {update ? "Update" : "Post"}
              </button>
              <button type="button" className="add-review-post-btn"
               onClick={() => navigate(`/games/${gameId}`)}>Cancel</button>
              </div>
              {error && <div className="add-review-error">{error}</div>}
              {success && <div className="add-review-success">{success}</div>}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
