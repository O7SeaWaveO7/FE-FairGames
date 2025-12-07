// Login/UpdateUser.tsx
import { FormEvent, useContext, useState, JSX } from "react";
import { LoginContext } from "../../App"; // Adjust path as needed
import { LoginResult } from "../interfaces"; // Ensure this path is correct

function UpdateProfile(): JSX.Element {
  const {
    user: currentUser,
    isAdmin: isCurrentUserAdmin,
    setUser,
  } = useContext(LoginContext);

  const [selfNewPassword, setSelfNewPassword] = useState<string>("");
  const [selfConfirmNewPassword, setSelfConfirmNewPassword] =
    useState<string>("");
  const [selfMessage, setSelfMessage] = useState<string | null>(null);
  const [selfIsError, setSelfIsError] = useState<boolean>(false);
  const [selfIsLoading, setSelfIsLoading] = useState<boolean>(false);

  if (!currentUser.username) {
    return <p>Please log in to manage your profile.</p>;
  }

  const handleSelfSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSelfMessage(null);
    setSelfIsError(false);
    setSelfIsLoading(true);

    if (selfNewPassword !== selfConfirmNewPassword) {
      setSelfMessage("Passwords do not match.");
      setSelfIsError(true);
      setSelfIsLoading(false);
      return;
    }

    try {
      // Fixed: Corrected the endpoint to match backend route (users router + /login/)
      const response = await fetch("http://localhost:1339/users/login/", {
        method: "PUT",
        credentials: "include" as RequestCredentials,
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify({
          username: currentUser.username,
          password: selfNewPassword,
          isAdmin: isCurrentUserAdmin,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        setSelfMessage(errorText || "Failed to update your profile.");
        setSelfIsError(true);
        return;
      }

      // Fixed: Handle response properly - backend returns User directly, not LoginResult
      const updatedUser = await response.json();
      setSelfMessage("Your profile updated successfully!");
      setSelfIsError(false);
      setSelfNewPassword("");
      setSelfConfirmNewPassword("");

      // Update user context with the returned user data
      setUser(updatedUser);
    } catch (error: unknown) {
      setSelfMessage(
        (error as Error).message || "An unexpected error occurred."
      );
      setSelfIsError(true);
    } finally {
      setSelfIsLoading(false);
    }
  };

  return (
    <div className="update-profile-container">
      <h2 className="update-profile-title">Manage Your Profile</h2>
      <form onSubmit={handleSelfSubmit} className="update-profile-form">
        <div className="form-group">
          <label htmlFor="selfUsername">Your Username:</label>
          <input
            type="text"
            id="selfUsername"
            value={currentUser.username}
            disabled
            className="update-profile-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="selfNewPassword">New Password:</label>
          <input
            type="password"
            id="selfNewPassword"
            value={selfNewPassword}
            onChange={(e) => setSelfNewPassword(e.target.value)}
            placeholder="Enter new password"
            required
            className="update-profile-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="selfConfirmNewPassword">Confirm New Password:</label>
          <input
            type="password"
            id="selfConfirmNewPassword"
            value={selfConfirmNewPassword}
            onChange={(e) => setSelfConfirmNewPassword(e.target.value)}
            placeholder="Confirm new password"
            required
            className="update-profile-input"
          />
        </div>

        {selfMessage && (
          <p className={`message ${selfIsError ? "error" : "success"}`}>
            {selfMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={selfIsLoading}
          className="update-profile-button"
        >
          {selfIsLoading ? "Updating..." : "Update My Profile"}
        </button>
      </form>
    </div>
  );
}

export default UpdateProfile;
