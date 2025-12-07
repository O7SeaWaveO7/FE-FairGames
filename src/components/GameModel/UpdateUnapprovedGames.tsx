import { useState, useEffect, JSX } from "react";
import Select from "react-select";
import { Game } from "./Game";
import { Genre } from "../GenreFolder/Genre.tsx";

interface UpdateUnapprovedGamesProps {
  game: Game;
}

export function UpdateUnapprovedGames({
  game,
}: UpdateUnapprovedGamesProps): JSX.Element {
  const [formData, setFormData] = useState<Game>(game);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sync formData when `game` prop changes
  useEffect(() => {
    setFormData(game);
    setError(null);
    setSuccessMsg(null);
  }, [game]);

  // Fetch genres on mount
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("http://localhost:1339/genres", {
          method: "GET",
          credentials: "include" as RequestCredentials,
        });
        if (!response.ok) {
          throw new Error("Failed to fetch genres.");
        }
        const result = await response.json();
        setGenres(result);
      } catch (err) {
        console.error("Failed to fetch genres:", err);
      }
    };
    fetchGenres();
  }, []);

  const genreOptions = genres.map((genre) => ({
    value: genre._id,
    label: genre.name,
  }));

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "links" ? value.split(",").map((link) => link.trim()) : value,
    }));
    if (error) setError(null);
    if (successMsg) setSuccessMsg(null);
  };

  const handleGenreChange = (selected: any) => {
    setFormData((prev) => ({
      ...prev,
      genres: selected ? selected.map((option: any) => option.value) : [],
    }));
    if (error) setError(null);
    if (successMsg) setSuccessMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    setSuccessMsg(null);

    const requestOptions = {
      method: "PUT",
      body: JSON.stringify({
        ...formData,
        publicationDate: new Date(formData.publicationDate),
        links: formData.links.map((link) => link.trim()),
      }),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
      credentials: "include" as RequestCredentials,
    };

    try {
      const response = await fetch(
        `http://localhost:1339/games/unapproved/${formData._id}`,
        requestOptions
      );

      const text = await response.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        result = text;
      }

      if (response.status === 400) {
        setError(result.message || "Bad request. Please check your inputs.");
        return;
      } else if (response.status === 500) {
        setError(result.message || "Server error. Please try again later.");
        return;
      } else if (!response.ok) {
        setError(
          result.message || "An error occurred while updating the game."
        );
        return;
      }

      setSuccessMsg("Game updated successfully!");
    } catch (err: any) {
      console.error("[Form] Network or unknown error:", err);
      setError("Failed to connect to the server. Please try again later.");
    }
  };

  const customStyles = {
    control: (provided: any) => ({
      ...provided,
      color: "black",
    }),
    singleValue: (provided: any) => ({
      ...provided,
      color: "black",
    }),
    multiValueLabel: (provided: any) => ({
      ...provided,
      color: "black",
    }),
    option: (provided: any, state: any) => ({
      ...provided,
      color: "black",
      backgroundColor: state.isFocused ? "#f0f0f0" : "white",
    }),
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <label>
        Title:
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Publisher:
        <input
          type="text"
          name="publisher"
          value={formData.publisher}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Developer:
        <input
          type="text"
          name="developer"
          value={formData.developer}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Publication Date:
        <input
          type="date"
          name="publicationDate"
          value={formData.publicationDate.slice(0, 10)} // YYYY-MM-DD format for date input
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Picture URL:
        <input
          type="text"
          name="picture"
          value={formData.picture}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Genres:
        <Select
          isMulti
          options={genreOptions}
          value={genreOptions.filter((opt) =>
            formData.genres.includes(opt.value)
          )}
          onChange={handleGenreChange}
          styles={customStyles}
        />
      </label>

      <label>
        Links (comma-separated URLs):
        <textarea
          name="links"
          value={formData.links.join(", ")}
          onChange={handleChange}
          required
        />
      </label>

      {error && <div style={{ color: "red" }}>{error}</div>}
      {successMsg && <div style={{ color: "green" }}>{successMsg}</div>}

      <button
        type="submit"
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: "#7b1e3b",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Update Game
      </button>
    </form>
  );
}
