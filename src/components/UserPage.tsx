// UserPage.tsx
import { JSX, useContext, useState } from "react";
import { LogoutButton } from "./Login/LogoutButton"; // Adjust path as needed
import { LoginContext } from "../App"; // Adjust path to your App.tsx and LoginContext
import UserReviews from "./UserProfile/UserReview"; // Adjust path as needed
import { EditProfileOverlay } from "./UserProfile/EditProfilePicture"; // Make sure this path is correct for your project
import "./UserPageCss.css"; // The main CSS for the user page layout
import UpdateProfile from "./Login/UpdateUser"; // This is your refactored UpdateProfile component

export default function UserPage(): JSX.Element {
  const { user } = useContext(LoginContext);
  const [isEditProfileOverlayOpen, setIsEditProfileOverlayOpen] =
    useState(false);
  const [isUpdateProfileOverlayOpen, setIsUpdateProfileOverlayOpen] =
    useState(false); // New state for UpdateProfile overlay

  const handleCloseEditProfile = () => {
    setIsEditProfileOverlayOpen(false);
  };

  const handleCloseUpdateProfile = () => {
    setIsUpdateProfileOverlayOpen(false);
  };

  return (
    <div className="user-page-wrapper">
      <div className="user-page-container">
        <div className="sidebar">
          <div className="profile-section">
            <img
              src={user?.pfp || "/default-profile.png"}
              alt="User Profile"
              className="profile-pic"
              onClick={() => setIsEditProfileOverlayOpen(true)}
              style={{ cursor: "pointer" }}
            />
            <div className="user-name">{user.username}</div>
          </div>

          <div className="profile-actions">
            {/* Button to open the Update Profile overlay */}
            <button
              onClick={() => setIsUpdateProfileOverlayOpen(true)}
              className="action-button"
            >
              Update Profile
            </button>
            <LogoutButton className="action-button" />
          </div>
        </div>

        <div className="main-content">
          <UserReviews />
        </div>
      </div>

      {isEditProfileOverlayOpen && (
        <EditProfileOverlay onClose={handleCloseEditProfile} />
      )}

      {/* Render UpdateProfile as an overlay */}
      {isUpdateProfileOverlayOpen && (
        <div className="overlay">
          <div className="overlay-content">
            <button className="close-button" onClick={handleCloseUpdateProfile}>
              X
            </button>
            <UpdateProfile />
          </div>
        </div>
      )}
    </div>
  );
}
