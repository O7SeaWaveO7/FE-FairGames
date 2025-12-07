import { useState, useEffect, JSX } from "react";
import "../AddUnapprovedGameCss.css";

interface Genre {
  _id: string;
  name: string;
}

export function AddUnapprovedGame(): JSX.Element {
  const [formData, setFormData] = useState({
    title: "",
    publisher: "",
    developer: "",
    publicationDate: "",
    picture: "", // Added picture back for URL input
    genres: [] as string[],
    links: "",
  });

  const [genres, setGenres] = useState<Genre[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGenres() {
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
        const result = await response.json();
        setGenres(result);
        setError(null);
      } catch (err: any) {
        console.error("Failed to fetch genres:", err);
        setError(err.message || "Unknown error while fetching genres.");
      }
    }
    fetchGenres();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setFormData((prev) => ({
      ...prev,
      genres: Array.from(new Set([...prev.genres, ...selectedOptions])),
    }));

    setGenres((prevGenres) => {
      const selectedGenres = prevGenres.filter((genre) =>
        selectedOptions.includes(genre._id)
      );
      const unselectedGenres = prevGenres.filter(
        (genre) => !selectedOptions.includes(genre._id)
      );
      return [...selectedGenres, ...unselectedGenres];
    });
  };

  const handleRemoveGenre = (genreId: string) => {
    setFormData((prev) => ({
      ...prev,
      genres: prev.genres.filter((id) => id !== genreId),
    }));

    setGenres((prevGenres) => {
      const removedGenre = prevGenres.find((genre) => genre._id === genreId);
      const remainingGenres = prevGenres.filter(
        (genre) => genre._id !== genreId
      );
      return removedGenre
        ? [...remainingGenres, removedGenre]
        : remainingGenres;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);

    const requestBody = {
      ...formData,
      publicationDate: new Date(formData.publicationDate),
      links: formData.links.split(",").map((link) => link.trim()),
    };

    const requestOptions = {
      method: "POST",
      body: JSON.stringify(requestBody),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
      credentials: "include" as RequestCredentials,
    };

    try {
      const response = await fetch(
        "http://localhost:1339/games/unapproved",
        requestOptions
      );

      if (!response.ok) {
        if (response.status === 400) {
          setError("Invalid input while adding the game.");
        } else if (response.status === 500) {
          setError("Server error while adding the game.");
        } else {
          const text = await response.text();
          setError(text || "Unexpected error while adding the game.");
        }
        return;
      }

      const result = await response.json();
      console.log("[Form] Successfully added:", result);
      alert("Game added successfully!");

      setFormData({
        title: "",
        publisher: "",
        developer: "",
        publicationDate: "",
        picture: "", // Reset picture to empty string
        genres: [],
        links: "",
      });
      setError(null);
    } catch (err: any) {
      console.error("[Form] Network or unknown error:", err);
      setError(err.message || "Failed to connect to the server.");
    }
  };

  return (
    <div className="add-game-container">
      <form onSubmit={handleSubmit} className="add-game-form">
        <div className="form-column">
          <label className="form-label">
            Game Name:
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
              className="form-input"
            />
          </label>

          <label className="form-label">
            Genres:
            <select
              name="genres"
              multiple
              value={formData.genres}
              onChange={handleChange}
              required
              className="form-select genres-select"
            >
              {genres.map((genre) => (
                <option key={genre._id} value={genre._id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-label">
            Release Date:
            <input
              type="date"
              name="publicationDate"
              value={formData.publicationDate}
              onChange={(e) =>
                setFormData({ ...formData, publicationDate: e.target.value })
              }
              required
              className="form-input"
            />
          </label>
        </div>

        <div className="form-column">
          <label className="form-label">
            Publishers:
            <input
              type="text"
              name="publisher"
              value={formData.publisher}
              onChange={(e) =>
                setFormData({ ...formData, publisher: e.target.value })
              }
              required
              className="form-input"
            />
          </label>

          <label className="form-label">
            Developers:
            <input
              type="text"
              name="developer"
              value={formData.developer}
              onChange={(e) =>
                setFormData({ ...formData, developer: e.target.value })
              }
              required
              className="form-input"
            />
          </label>

          {/* Only the image URL input remains */}
          <label className="form-label">
            Image URL:
            <input
              type="text"
              name="picture"
              value={formData.picture}
              onChange={(e) =>
                setFormData({ ...formData, picture: e.target.value })
              }
              placeholder="Paste an image URL"
              className="form-input"
            />
            <div className="image-preview">
              {formData.picture ? (
                <img src={formData.picture} alt="Game preview" />
              ) : (
                "Image Preview"
              )}
            </div>
          </label>
        </div>

        <div className="form-label" style={{ gridColumn: "1 / -1" }}>
          Selected Genres:
          <div className="selected-genres-container">
            {formData.genres.length > 0 ? (
              formData.genres.map((genreId) => {
                const genre = genres.find((g) => g._id === genreId);
                return (
                  <span
                    key={genreId}
                    className="selected-genre-tag"
                    onClick={() => handleRemoveGenre(genreId)}
                  >
                    {genre?.name || "Unknown"}
                    <span>x</span>
                  </span>
                );
              })
            ) : (
              <span className="no-genres-selected">No genres selected</span>
            )}
          </div>
        </div>

        <label className="form-label" style={{ gridColumn: "1 / -1" }}>
          Links (comma-separated URLs):
          <textarea
            name="links"
            value={formData.links}
            onChange={(e) =>
              setFormData({ ...formData, links: e.target.value })
            }
            required
            rows={4}
            className="form-textarea"
          />
        </label>

        <button type="submit" className="submit-button">
          Submit
        </button>

        {error && <div className="error-message">{error}</div>}
      </form>
    </div>
  );
}
