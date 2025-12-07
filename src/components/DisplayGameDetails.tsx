import { useEffect, useState, useContext } from "react";
import { JSX } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./homePageCss.css";
import { Game } from "./GameModel/Game.tsx";
import "./DisplayGameDetailsCss.css";
import { LoginContext } from "../App.tsx";
import { Genre } from "./GenreFolder/AddGenreForm.tsx";

function DisplayGamePage(): JSX.Element {
  const { gameId } = useParams<{ gameId: string }>();
  const [game, setGame] = useState<Game | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [reviewsCount, setReviewsCount] = useState<number>(0);
  const [reviews, setReviews] = useState<unknown[]>([]);
  const [hasUserReviewed, setHasUserReviewed] = useState<boolean>(false);
  // Removed the 'username' state, relying on currentUsername from context
  const [getUserReview, setUserReview] = useState<{
    reviewerUsername: string;
    description: string;
    rating: number;
  } | null>(null);
  const [profilePictures, setProfilePictures] = useState<{
    [username: string]: string;
  }>({});
  const [genres, setGenres] = useState<Genre[]>([]);

  const navigate = useNavigate();

  const { user, isLoggedIn } = useContext(LoginContext);
  // Safely access user.username, defaulting to an empty string if user is null/undefined
  const currentUsername = user?.username || "";

  const formatDate = (dateString: string | undefined): string => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await fetch(
          `http://localhost:1339/games/approved/${gameId}`,
          {
            credentials: "include" as RequestCredentials,
          }
        );
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching game details.");
          } else if (response.status === 500) {
            setError("Server error while fetching game details.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching game details.");
          }
          return;
        }
        const data = await response.json();
        setGame(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error fetching game details.");
        }
      }
    };
    fetchGame();
  }, [gameId]);

  // Get game's average rating
  useEffect(() => {
    const getAverage = async () => {
      if (!gameId) return;
      try {
        const response = await fetch(
          `http://localhost:1339/reviews/average/${gameId}`
        );

        if (response.ok) {
          const data = await response.json();
          setRating(data.averageRating);
          setReviewsCount(data.reviewCount);
        }
      } catch (error: unknown) {
        setRating(null);
        setReviewsCount(0);

        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error while trying to fetch the game average.");
        }
      }
    };

    getAverage();
  }, [gameId]);

  // Fetch all reviews for the game
  useEffect(() => {
    const fetchReviews = async () => {
      if (!gameId) return;
      try {
        const response = await fetch(
          `http://localhost:1339/reviews/game/${gameId}`,
          {
            credentials: "include" as RequestCredentials,
          }
        );
        if (!response.ok) {
          setError("Failed to fetch reviews.");
          setReviews([]);
          setRating(null); // Reset rating if reviews fail to load
          setReviewsCount(0); // Reset count if reviews fail to load
          return;
        }
        const fetchedReviews = await response.json();
        setReviews(fetchedReviews);

        if (Array.isArray(fetchedReviews) && fetchedReviews.length > 0) {
          const avg =
            fetchedReviews.reduce((sum: number, r: unknown) => {
              const review = r as { rating?: number };
              return sum + (review.rating || 0);
            }, 0) / fetchedReviews.length;
          setRating(avg);
          setReviewsCount(fetchedReviews.length);
        } else {
          setRating(null);
          setReviewsCount(0);
        }
      } catch (error: unknown) {
        setError("Error fetching reviews.");
        setReviews([]);
        setRating(null);
        setReviewsCount(0);
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error while trying to fetch reviews.");
        }
      }
    };
    fetchReviews();
  }, [gameId]);

  // Check if the current user has reviewed this game
  useEffect(() => {
    const fetchUserReviewStatus = async () => {
      if (!gameId || !isLoggedIn || !currentUsername) {
        setHasUserReviewed(false);
        setUserReview(null); // Also clear user review if not logged in or no username
        return;
      }
      try {
        const queryParams = new URLSearchParams({
          username: currentUsername,
          gameId: gameId,
        }).toString();

        const response = await fetch(
          `http://localhost:1339/reviews/user-review?${queryParams}`,
          {
            method: "GET",
            credentials: "include" as RequestCredentials,
          }
        );

        if (response.ok) {
          const data = await response.json();
          // Check if data is an object and not empty to determine if a review exists
          if (data && Object.keys(data).length > 0) {
            setHasUserReviewed(true);
            setUserReview(data); // Set the user's review
          } else {
            setHasUserReviewed(false);
            setUserReview(null); // No user review found
          }
        } else {
          setHasUserReviewed(false);
          setUserReview(null);
        }
      } catch (error) {
        console.error("Error checking user review status:", error);
        setHasUserReviewed(false);
        setUserReview(null);
      }
    };

    fetchUserReviewStatus();
  }, [gameId, isLoggedIn, currentUsername]); // Depend on isLoggedIn and currentUsername

  // Consolidated useEffect for fetching user profile pictures
  useEffect(() => {
    const fetchProfilePicturesForReviews = async () => {
      // Get all unique reviewer usernames from the current reviews state
      const reviewersToFetch = Array.from(
        new Set(
          (reviews as Array<any>)
            .map((r) => r.username || r.reviewerUsername)
            .filter(Boolean)
        )
      ).filter((reviewer) => !profilePictures[reviewer]); // Only fetch if not already in state

      // Also include the current user if logged in and their PFP isn't fetched
      if (isLoggedIn && currentUsername && !profilePictures[currentUsername]) {
        reviewersToFetch.push(currentUsername);
      }

      if (reviewersToFetch.length === 0) {
        return; // No new profile pictures to fetch
      }

      const newProfilePictures: { [key: string]: string } = {
        ...profilePictures,
      }; // Start with existing PPs

      for (const reviewer of reviewersToFetch) {
        try {
          const response = await fetch(
            `http://localhost:1339/users/${reviewer}`
          );
          const data = response.ok ? await response.json() : {};

          let pfpUrl = "/Images/default-pfp.png"; // Default path if no pfp data
          if (data.pfp) {
            try {
              // Attempt to create a URL object to check if it's an absolute URL
              const url = new URL(data.pfp);
              pfpUrl = url.href; // It's already a full URL
            } catch {
              // It's a relative path, prepend the base URL
              pfpUrl = `http://localhost:1339${
                data.pfp.startsWith("/") ? data.pfp : "/" + data.pfp
              }`;
            }
          }
          newProfilePictures[reviewer] = pfpUrl;
        } catch {
          newProfilePictures[reviewer] = "/Images/default-pfp.png";
        }
      }
      setProfilePictures(newProfilePictures); // Update state with the new object
    };

    // Only run this effect if there are reviews or if the user is logged in
    if (reviews.length > 0 || (isLoggedIn && currentUsername)) {
      fetchProfilePicturesForReviews();
    }
  }, [reviews, isLoggedIn, currentUsername, profilePictures]); // Depend on reviews, isLoggedIn, currentUsername, and profilePictures

  const addReviewClick = (id: string) => {
    navigate(`/reviews/${id}`);
  };

  // Delete review
  const deleteReview = async () => {
    try {
      const response = await fetch("http://localhost:1339/reviews/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ gameId: gameId, username: currentUsername }), // Use currentUsername
      });

      if (response.ok) {
        // Clear user review state
        setUserReview(null);
        setHasUserReviewed(false);

        // Immediately refetch reviews to update the list and average rating
        const refreshReviewsResponse = await fetch(
          `http://localhost:1339/reviews/game/${gameId}`,
          { credentials: "include" }
        );
        if (!refreshReviewsResponse.ok) {
          setError("Failed to refresh reviews after deletion.");
          setReviews([]);
          setRating(null);
          setReviewsCount(0);
          return;
        }
        const updatedReviews = await refreshReviewsResponse.json();
        setReviews(updatedReviews);

        // Recalculate average rating after deletion
        if (Array.isArray(updatedReviews) && updatedReviews.length > 0) {
          const avg =
            updatedReviews.reduce((sum: number, r: unknown) => {
              const review = r as { rating?: number };
              return sum + (review.rating || 0);
            }, 0) / updatedReviews.length;
          setRating(avg);
          setReviewsCount(updatedReviews.length);
        } else {
          setRating(null);
          setReviewsCount(0);
        }
      } else {
        const errorText = await response.text();
        setError(errorText || "Failed to delete review.");
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error while deleting your review.");
      }
    }
  };

  // Get genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("http://localhost:1339/genres", {
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching genres.");
          } else if (response.status === 500) {
            setError("Server error while fetching genres.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching genres.");
          }
          return;
        }
        const data = await response.json();
        setGenres(data);
        setError(null);
      } catch (error: unknown) {
        console.error("Error fetching genres:", error);
        setError(
          error instanceof Error
            ? error.message
            : "Unknown error fetching genres."
        );
      }
    };
    fetchGenres();
  }, []);

  const getGenreNames = (genreIds: string[]): string => {
    return genreIds
      .map(
        (id) =>
          genres.find((genre) => genre._id?.toString() === id)?.name ||
          "Unknown"
      )
      .join(", ");
  };

  return (
    <div className="display-game-root">
      <div className="display-game-card">
        {error && <div className="error-message">{error}</div>}
        {game && (
          <>
            {/* Game image */}
            {game.picture && (
              <img
                // IMPORTANT: If game.picture is a relative path (e.g., /uploads/image.png),
                // prepend the base URL: src={`http://localhost:1339${game.picture}`}
                src={game.picture}
                alt={game.title}
                className="display-game-img"
              />
            )}

            {/* Game title */}
            <h1 className="display-game-title">{game.title}</h1>

            {/* Rating, Reviews */}
            <div className="display-game-rating-row">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="display-game-star"
                  style={{
                    color:
                      rating !== null && i < Math.floor(rating)
                        ? "#FFD700"
                        : "#b3c1d1",
                  }}
                >
                  ★
                </span>
              ))}
              <span className="display-game-rating">
                {rating !== null ? rating.toFixed(1) : "N/A"}
              </span>
              <span className="display-game-reviews">
                {reviewsCount > 0 ? `${reviewsCount} Reviews` : ""}
              </span>
            </div>

            <ul className="game-info-list">
              {/* Genres */}
              {genres.length > 0 && (
                <li>
                  <span className="game-info-label">Genres</span>{" "}
                  {getGenreNames(game.genres.map((id) => id.toString()))}
                </li>
              )}

              {/* Release date */}
              {game.publicationDate && (
                <li>
                  <span className="game-info-label">Release Date</span>{" "}
                  {formatDate(game.publicationDate)}
                </li>
              )}

              {/* Developers */}
              {game.developer && (
                <li>
                  <span className="game-info-label">Developer</span>{" "}
                  {Array.isArray(game.developer)
                    ? game.developer.join(", ")
                    : game.developer}
                </li>
              )}

              {/* Publishers */}
              {game.publisher && (
                <li>
                  <span className="game-info-label">Publishers</span>{" "}
                  {Array.isArray(game.publisher)
                    ? game.publisher.join(", ")
                    : game.publisher}
                </li>
              )}
            </ul>
          </>
        )}
      </div>

      {/* Reviews Section */}
      <div className="reviews-container">
        <div className="add-review">
          <div className="user-review-profile">
            <img
              className="user-pfp"
              src={
                isLoggedIn && currentUsername && profilePictures[currentUsername]
                  ? profilePictures[currentUsername]
                  : "/Images/default-pfp.png"
              }
              alt="User Profile"
            />
            {isLoggedIn &&
              hasUserReviewed &&
              getUserReview &&
              typeof getUserReview.rating === "number" && (
                <div className="user-review-stars">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="review-star"
                      style={{
                        color:
                          i < Math.round(getUserReview.rating)
                            ? "#FFD700"
                            : "#b3c1d1",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              )}
          </div>

          {isLoggedIn && !hasUserReviewed ? (
            <button
              className="post-review-button"
              onClick={() => {
                if (game) {
                  addReviewClick(game._id);
                }
              }}
            >
              Write a review
            </button>
          ) : isLoggedIn && hasUserReviewed ? (
            <div className="user-review-section">
              <div className="user-review-description">
                {(getUserReview as { description?: string })?.description}
              </div>
              <button
                className="edit-delete-button"
                onClick={() => {
                  navigate(`/reviews/${game?._id}`, {
                    state: { review: getUserReview },
                  });
                }}
              >
                Edit
              </button>
              <button className="edit-delete-button" onClick={deleteReview}>
                Delete
              </button>
            </div>
          ) : (
            <div
              style={{
                color: "#b3c1d1",
                fontStyle: "italic",
                marginLeft: "1rem",
              }}
            >
              Log in to write a review.
            </div>
          )}
        </div>

        <hr className="divider-line" />

        {/* All reviews Section */}
        <div>
          {Array.isArray(reviews) && reviews.length > 0 ? (
            reviews.map((review, idx) => {
              const typedReview = review as {
                username?: string;
                reviewerUsername?: string;
                rating?: number;
                description?: string;
              };

              const reviewer =
                typedReview.username || typedReview.reviewerUsername || "";

              return (
                <div key={idx} className="all-reviews-card">
                  <div className="review-row">
                    <div className="profile-pictures">
                      <img
                        src={
                          profilePictures[reviewer] || "/Images/default-pfp.png"
                        }
                        alt="Profile"
                        className="profile-img"
                      />
                      <div className="review-rating-stars">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className="review-star"
                            style={{
                              color:
                                typedReview.rating &&
                                i < Math.round(typedReview.rating)
                                  ? "#FFD700"
                                  : "#b3c1d1",
                            }}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="review-content">
                      <div className="review-username">{reviewer}</div>
                      <div className="review-description">
                        {typedReview.description}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-reviews">No reviews yet for this game.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DisplayGamePage;
