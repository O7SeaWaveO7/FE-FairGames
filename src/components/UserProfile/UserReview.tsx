// UserReviews.tsx
import { useEffect, useState, useContext } from "react";
import { LoginContext } from "../../App";

interface Review {
  _id?: string;
  description: string;
  rating: number;
  gameId: string;
  reviewerUsername: string;
}

interface GameDetails {
  _id: string;
  title: string;
  picture?: string;
}

interface EnrichedReview extends Review {
  gameDetails?: GameDetails;
}

export default function UserReviews() {
  const { user, isLoggedIn } = useContext(LoginContext);
  const [reviews, setReviews] = useState<EnrichedReview[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchReviewsAndGameInfo() {
      if (!isLoggedIn || !user?.username) {
        console.log(
          "Not logged in or username not available, skipping fetch reviews."
        );
        setReviews([]);
        setError("");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const reviewResponse = await fetch(
          `http://localhost:1339/reviews/user/${user.username}`,
          { credentials: "include" }
        );
        const reviewContentType = reviewResponse.headers.get("content-type");

        if (!reviewResponse.ok) {
          const errorMessage = reviewContentType?.includes("application/json")
            ? (await reviewResponse.json()).errorMessage
            : await reviewResponse.text();
          throw new Error(errorMessage || "Failed to fetch user reviews.");
        }
        if (!reviewContentType?.includes("application/json")) {
          throw new Error(
            "Expected JSON for reviews but received something else."
          );
        }
        const userReviews: Review[] = await reviewResponse.json();

        if (userReviews.length === 0) {
          setReviews([]);
          setLoading(false);
          return;
        }

        const uniqueGameIds = Array.from(
          new Set(userReviews.map((r) => r.gameId))
        );

        const gameFetchPromises = uniqueGameIds.map(async (gameId) => {
          try {
            const gameResponse = await fetch(
              `http://localhost:1339/games/approved/${gameId}`,
              { credentials: "include" }
            );
            if (!gameResponse.ok) {
              console.warn(
                `Failed to fetch game details for ID: ${gameId}. Status: ${gameResponse.status}`
              );
              return null;
            }
            const gameData = await gameResponse.json();
            return {
              _id: gameData._id,
              title: gameData.title,
              picture: gameData.picture,
            } as GameDetails;
          } catch (gameError) {
            console.error(`Error fetching game ID ${gameId}:`, gameError);
            return null;
          }
        });

        const gameResults = await Promise.all(gameFetchPromises);

        const gameDetailsMap = new Map<string, GameDetails>();
        gameResults.forEach((game) => {
          if (game) {
            gameDetailsMap.set(game._id, game);
          }
        });

        const enrichedReviews: EnrichedReview[] = userReviews.map((review) => ({
          ...review,
          gameDetails: gameDetailsMap.get(review.gameId),
        }));

        setReviews(enrichedReviews);
      } catch (err: any) {
        setError(
          err.message || "An unknown error occurred while fetching reviews."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReviewsAndGameInfo();
  }, [user?.username, isLoggedIn]);

  return (
    <>
      {/* ADDED: This H2 is now correctly placed within UserReviews */}
      <h2 className="main-title">
        My Reviews {reviews.length > 0 && `(${reviews.length})`}
      </h2>
      {loading && <p>Loading your reviews...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && reviews.length === 0 && !error ? (
        <p>You haven't posted any reviews yet.</p>
      ) : (
        <ul className="review-list">
          {reviews.map((review) => (
            <li
              key={review._id || `${review.gameId}-${review.reviewerUsername}`}
              className="review-card"
            >
              {review.gameDetails?.picture && (
                <img
                  src={review.gameDetails.picture}
                  alt={review.gameDetails.title || "Game Image"}
                  className="game-cover"
                />
              )}
              <div className="review-details">
                <h3 className="game-title">
                  {review.gameDetails?.title || `Game ID: ${review.gameId}`}
                </h3>
                <div className="star-rating">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`star ${review.rating > i ? "filled" : ""}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="review-description">
                  {review.description}{" "}
                  {review.description.length > 100 && (
                    <span className="view-more">View More</span>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
