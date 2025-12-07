import { useEffect, useState, useContext, CSSProperties } from "react"; // Import CSSProperties
import { JSX } from "react";
import "./HomePageCss.css";
import { Game } from "./GameModel/Game.tsx";
import { useNavigate } from "react-router-dom";
import { Genre } from "./GenreFolder/AddGenreForm.tsx";
import { LoginContext } from "../App.tsx";

export function DisplayGames(): JSX.Element {
  const [games, setGames] = useState<Game[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [startIdx, setStartIdx] = useState(0);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [latestReview, setUserReview] = useState<
    Array<{
      reviewerUsername: string;
      description: string;
      rating: number;
      gameId: string;
      _id: string;
    }>
  >([]);
  const [latestReviewGame, setLatestReviewGame] = useState<Game[] | null>(null);
  const { user, isLoggedIn } = useContext(LoginContext);

  useEffect(() => {
    const fetchUserReviews = async () => {
      if (!user?.username) return;
      try {
        const response = await fetch(
          `http://localhost:1339/reviews/user/${user.username}`,
          {
            credentials: "include",
          }
        );
        if (response.ok) {
          const data = await response.json();
          setUserReview(Array.isArray(data) ? data : []);
          const games = await Promise.all(
            data.map((review: { gameId: string }) =>
              fetch(`http://localhost:1339/games/approved/${review.gameId}`, {
                credentials: "include" as RequestCredentials,
              }).then((res) => (res.ok ? res.json() : null))
            )
          );
          setLatestReviewGame(games);
        }
      } catch (error) {
        setUserReview([]);
        setLatestReviewGame([]);
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error fetching unapproved games.");
        }
      }
    };
    fetchUserReviews();
  }, [user?.username]);

  useEffect(() => {
    const fetchLatestReview = async () => {
      try {
        const response = await fetch(
          "http://localhost:1339/reviews/latest-review",
          {
            method: "GET",
            credentials: "include",
          }
        );
        if (response.ok) {
          const data = await response.json();
          setUserReview(data);
          console.log("Latest review data:", data);

          if (data.gameId) {
            const gameRes = await fetch(
              `http://localhost:1339/games/approved/${data.gameId}`,
              {
                credentials: "include" as RequestCredentials,
              }
            );
            if (gameRes.ok) {
              const gameData = await gameRes.json();
              setLatestReviewGame(gameData);
            } else {
              setLatestReviewGame(null);
            }
          }
        }
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error fetching latest review or game.");
        }
        setLatestReviewGame(null);
      }
    };
    fetchLatestReview();
  }, []);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch("http://localhost:1339/games/approved", {
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          if (response.status === 400) {
            setError("Invalid input while fetching games.");
          } else if (response.status === 500) {
            setError("Server error while fetching unapproved games.");
          } else {
            const text = await response.text();
            setError(text || "Unexpected error while fetching games.");
          }
          return;
        }
        const data = await response.json();
        setGames(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Unknown error fetching unapproved games.");
        }
      }
    };
    fetchGames();
  }, []);

  //get genres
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

  const handleGameClick = (gameId: string) => {
    navigate(`/games/${gameId}`);
  };

  const filteredGames = games.filter(
    (
      game //search for a game
    ) => game.title.toLowerCase().includes(search.toLowerCase())
  );

  const gamesByGenre: { [genre: string]: Game[] } = {};

  filteredGames.forEach((game) => {
    if (Array.isArray(game.genres)) {
      game.genres.forEach((genre: string) => {
        if (!gamesByGenre[genre]) gamesByGenre[genre] = [];
        gamesByGenre[genre].push(game);
      });
    }
  });

  if (search.trim() !== "") {
    return (
      <>
        <div className="search-bar">
          <input
            className="search-bar-container"
            type="text"
            placeholder="Search For Games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div
          style={{ width: "100%", maxWidth: 1100, margin: "2rem auto 0 auto" }}
        >
          <div className="games-grid">
            {filteredGames.length === 0 ? (
              <div>No games found.</div>
            ) : (
              filteredGames.map((game) => (
                <div
                  key={game._id}
                  className="game-card-grid"
                  onClick={() => handleGameClick(game._id)}
                  title={game.title}
                >
                  {game.picture ? (
                    <img
                      src={game.picture}
                      alt={`${game.title} cover`}
                      className="game-card-img-grid"
                    />
                  ) : (
                    <div>No Image</div>
                  )}
                  <span className="game-titles">{game.title}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </>
    );
  }

  // Determine the styling for the main content based on login status
  const mainContentStyle: CSSProperties = isLoggedIn
    ? {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginRight: "300px", // Keep the right margin when logged in
      }
    : {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "0 auto", // Center horizontally when not logged in
      };

  //only show carousels and grid when not searching
  return (
    <>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        {/* Reviews Sidebar */}
        {isLoggedIn &&
          Array.isArray(latestReview) &&
          latestReview.length > 0 && (
            <div className="latest-reviews-sidebar">
              <div className="latest-reviews-title">Your Latest Reviews</div>
              {latestReview.map((review, idx) => {
                const game = Array.isArray(latestReviewGame)
                  ? latestReviewGame[idx]
                  : latestReviewGame;
                return (
                  <div
                    key={review._id || idx}
                    className="latest-review-card"
                    onClick={() => handleGameClick(game?._id ?? "")}
                  >
                    <div className="latest-review-game" title={game?.title}>
                      {game?.picture ? (
                        <img
                          src={game.picture}
                          alt={`${game.title} cover`}
                          className="latest-review-img"
                        />
                      ) : (
                        <div>No Image</div>
                      )}
                      <div className="latest-review-details">
                        <div className="latest-review-rating">
                          ⭐ {review.rating} / 5
                        </div>
                        <div className="latest-review-description">
                          {review.description}
                        </div>
                        <div className="latest-review-gametitle">
                          {game?.title}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        <div style={mainContentStyle}>
          <h1>Welcome to Fair Games!</h1>
          <div className="search-bar" style={{ width: "100%", maxWidth: 500 }}>
            <input
              className="search-bar-container"
              type="text"
              placeholder="Search For Games..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {/* Carousel */}
          <div
            className="carousel-container"
            style={{ width: "100%", maxWidth: 900 }}
          >
            <button
              className="carousel-arrow"
              onClick={() => setStartIdx((prev) => Math.max(prev - 1, 0))}
              disabled={startIdx === 0}
              aria-label="Scroll left"
            >
              &#8592;
            </button>
            <div className="games-carousel">
              <div
                className={`game-card${
                  selectedGenre === "all" ? " selected" : ""
                }`}
                onClick={() => setSelectedGenre("all")}
                title="All"
              >
                <span style={{ fontSize: "2rem" }} role="img" aria-label="All">
                  ♾️
                </span>
                <span>All</span>
              </div>
              {genres.slice(startIdx, startIdx + 4).map((genre) => (
                <div
                  key={genre._id.toString()}
                  className={`game-card${
                    selectedGenre === genre._id.toString() ? " selected" : ""
                  }`}
                  onClick={() => setSelectedGenre(genre._id.toString())}
                  title={genre.name}
                >
                  <span
                    style={{ fontSize: "2rem" }}
                    role="img"
                    aria-label={genre.name}
                  >
                    🎮
                  </span>
                  <span style={{ marginTop: "0.5rem" }}>{genre.name}</span>
                </div>
              ))}
            </div>
            <button
              className="carousel-arrow"
              onClick={() =>
                setStartIdx((prev) =>
                  Math.min(prev + 1, Math.max(genres.length - 4, 0))
                )
              }
              disabled={startIdx + 4 >= genres.length}
              aria-label="Scroll right"
            >
              &#8594;
            </button>
          </div>
          {/* Games Grid */}
          <div className="games-grid-container">
            <div className="games-grid">
              {(selectedGenre === "all"
                ? filteredGames
                : filteredGames.filter(
                    (game) =>
                      Array.isArray(game.genres) &&
                      game.genres
                        .map((g: unknown) =>
                          typeof g === "string" ? g : String(g)
                        )
                        .includes(selectedGenre)
                  )
              ).map((game) => (
                <div
                  key={game._id}
                  className="game-card-grid"
                  onClick={() => handleGameClick(game._id)}
                  title={game.title}
                >
                  {game.picture ? (
                    <img
                      src={game.picture}
                      alt={`${game.title} cover`}
                      className="game-card-img-grid"
                    />
                  ) : (
                    <div>No Image</div>
                  )}
                  <span className="game-titles">{game.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
