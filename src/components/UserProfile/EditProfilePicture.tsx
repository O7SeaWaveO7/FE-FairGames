// EditProfileOverlay.tsx
import { JSX, useState, useContext, useEffect } from "react";
import { LoginContext } from "../../App"; // Adjust path to your App.tsx and LoginContext
import "../UserPageCss.css"; // The CSS for the overlay is likely in this file

interface EditProfileOverlayProps {
  onClose: () => void; // A function passed from the parent to close the overlay
}

export function EditProfileOverlay({
  onClose,
}: EditProfileOverlayProps): JSX.Element {
  const { user, setUser } = useContext(LoginContext);
  const [newPfpUrl, setNewPfpUrl] = useState(user?.pfp || "");
  const [editError, setEditError] = useState<string | null>(null);
  const [editSuccess, setEditSuccess] = useState<string | null>(null);

  // Effect to manage body/html scroll behavior when the overlay is active
  useEffect(() => {
    document.body.classList.add("user-page-no-scroll");
    document.documentElement.classList.add("user-page-no-scroll");

    return () => {
      document.body.classList.remove("user-page-no-scroll");
      document.documentElement.classList.remove("user-page-no-scroll");
    };
  }, []);

  const handleSaveProfile = async () => {
    setEditError(null);
    setEditSuccess(null);

    if (!user || !user.username) {
      setEditError("User information is not available.");
      return;
    }

    try {
      const response = await fetch("http://localhost:1339/users", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: user.username,
          pfp: newPfpUrl,
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to update profile.");
      }

      const updatedUser = await response.json();
      setUser(updatedUser);
      setEditSuccess("Profile updated successfully!");

      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: any) {
      console.error("Error saving profile:", err);
      setEditError(
        err.message || "An unexpected error occurred during update."
      );
    }
  };

  return (
    <div className="overlay">
      <div className="overlay-content">
        <h2>Edit Profile</h2>
        <div className="form-group">
          <label htmlFor="pfpUrl">Profile Picture URL:</label>
          <input
            type="text"
            id="pfpUrl"
            value={newPfpUrl}
            onChange={(e) => setNewPfpUrl(e.target.value)}
            placeholder="Enter new profile picture URL"
          />

          {newPfpUrl && (
            <img
              src={newPfpUrl}
              alt="New PFP Preview"
              className="pfp-preview"
            />
          )}
        </div>

        {editError && <div className="edit-error">{editError}</div>}
        {editSuccess && <div className="edit-success">{editSuccess}</div>}
        <div className="overlay-actions">
          <button className="save-button" onClick={handleSaveProfile}>
            Save
          </button>
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
