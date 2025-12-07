import { FormEvent, useContext, useState, useEffect, JSX } from "react";
import { LoginContext } from "../../App"; // Adjust path as needed
import { LoginResult } from "../interfaces"; // Ensure this path is correct

export function AdminUpdateUser(): JSX.Element {
  const { isAdmin: isCurrentUserAdmin } = useContext(LoginContext);

  // --- State for Admin User Search and Update ---
  const [searchUsername, setSearchUsername] = useState<string>("");
  const [foundUser, setFoundUser] = useState<LoginResult | null>(null);
  const [adminNewIsAdmin, setAdminNewIsAdmin] = useState<boolean>(false);
  const [adminMessage, setAdminMessage] = useState<string | null>(null);
  const [adminIsError, setAdminIsError] = useState<boolean>(false);
  const [adminIsLoading, setAdminIsLoading] = useState<boolean>(false);
  const [searchIsLoading, setSearchIsLoading] = useState<boolean>(false);

  // Clear found user and admin update fields when component mounts or admin status changes
  useEffect(() => {
    setFoundUser(null);
    setSearchUsername("");
    setAdminNewIsAdmin(false);
    setAdminMessage(null);
    setAdminIsError(false);
  }, [isCurrentUserAdmin]); // Dependency on isCurrentUserAdmin

  // Redirect if not admin
  if (!isCurrentUserAdmin) {
    return <p>You do not have administrative privileges to manage users.</p>;
  }

  // --- Admin User Search Logic ---
  const handleSearchUser = async (event: FormEvent) => {
    event.preventDefault();
    setFoundUser(null); // Clear previous search results
    setAdminMessage(null);
    setAdminIsError(false);
    setSearchIsLoading(true);

    if (!searchUsername.trim()) {
      // Use .trim() to handle empty strings or just spaces
      setAdminMessage("Please enter a username to search.");
      setAdminIsError(true);
      setSearchIsLoading(false);
      return;
    }

    try {
      // It's good practice to encode the username for URL safety
      const url = `http://localhost:1339/users/${encodeURIComponent(
        searchUsername
      )}`;
      const response = await fetch(url, {
        method: "GET",
        credentials: "include" as RequestCredentials, // Ensure credentials are sent
        headers: { "Content-Type": "application/json; charset=UTF-8" },
      });

      if (response.status === 404) {
        setAdminMessage(`User "${searchUsername}" not found.`);
        setAdminIsError(true);
        return;
      }

      if (!response.ok) {
        const errorText = await response.text();
        setAdminMessage(
          errorText || "An error occurred while fetching user data."
        );
        setAdminIsError(true);
        return;
      }

      const userDetails = await response.json();
      // Assuming userDetails structure matches LoginResult { user: User, isAdmin: boolean }
      setFoundUser(userDetails);
      setAdminNewIsAdmin(userDetails.isAdmin); // Initialize checkbox with current admin status
      setAdminMessage(null); // Clear any previous messages
    } catch (error: unknown) {
      setAdminMessage(
        (error as Error).message || "An error occurred during search."
      );
      setAdminIsError(true);
    } finally {
      setSearchIsLoading(false);
    }
  };

  // --- Admin Update User Logic (ONLY isAdmin status) ---
  const handleAdminUpdateUser = async (event: FormEvent) => {
    event.preventDefault();
    setAdminMessage(null);
    setAdminIsError(false);
    setAdminIsLoading(true);

    if (!foundUser) {
      setAdminMessage("No user selected for update. Please search first.");
      setAdminIsError(true);
      setAdminIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:1339/users/login", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify({
          username: foundUser.user.username, // Send the username of the user being updated
          isAdmin: adminNewIsAdmin, // Send the new admin status from the checkbox
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        setAdminMessage(
          errorText || `Failed to update ${foundUser.user.username}'s profile.`
        );
        setAdminIsError(true);
        return;
      }

      const updatedUserResult = await response.json();
      setAdminMessage(
        `User ${updatedUserResult.user.username} admin status updated successfully!`
      );
      setAdminIsError(false);
      setFoundUser(updatedUserResult); // Update the displayed user with the latest data, including new isAdmin status
    } catch (error: unknown) {
      setAdminMessage(
        (error as Error).message ||
          "An unexpected error occurred during update."
      );
      setAdminIsError(true);
    } finally {
      setAdminIsLoading(false);
    }
  };

  return (
    <div
      className="admin-user-management-container"
      style={{
        backgroundColor: "#f4f4f4",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        maxWidth: "600px",
        margin: "2rem auto",
        color: "#333",
      }}
    >
      <h2
        className="admin-section-title"
        style={{
          textAlign: "center",
          color: "#7b1e3b",
          marginBottom: "1.5rem",
        }}
      >
        Admin: Manage User Status
      </h2>

      {/* Admin User Search Form */}
      <form
        onSubmit={handleSearchUser}
        className="admin-form search-form"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginBottom: "2rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: "5px",
          backgroundColor: "#fff",
        }}
      >
        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="searchUsername"
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
            }}
          >
            Search User by Username:
          </label>
          <input
            type="text"
            id="searchUsername"
            value={searchUsername}
            onChange={(e) => setSearchUsername(e.target.value)}
            placeholder="Enter username to search"
            required
            className="admin-input"
            style={{
              width: "calc(100% - 20px)",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "1rem",
            }}
          />
        </div>
        <button
          type="submit"
          disabled={searchIsLoading}
          className="admin-button"
          style={{
            padding: "10px 15px",
            backgroundColor: "#7b1e3b",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold",
          }}
        >
          {searchIsLoading ? "Searching..." : "Search User"}
        </button>
        {adminMessage &&
          !foundUser && ( // Only show message if no user is found yet for search
            <p
              className={`message ${adminIsError ? "error" : "success"}`}
              style={{
                color: adminIsError ? "#d32f2f" : "#388e3c",
                marginTop: "1rem",
                textAlign: "center",
              }}
            >
              {adminMessage}
            </p>
          )}
      </form>

      {/* Display Found User and Admin Update Form */}
      {foundUser && (
        <div
          className="found-user-card"
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1.5rem",
            backgroundColor: "#fff",
          }}
        >
          <h3 style={{ color: "#7b1e3b", marginBottom: "1rem" }}>
            User Details: {foundUser.user.username}
          </h3>
          <p style={{ marginBottom: "0.5rem" }}>
            Profile Picture:{" "}
            {foundUser.user.pfp ? (
              <img
                src={foundUser.user.pfp}
                alt={`${foundUser.user.username}'s profile`}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  marginLeft: "10px",
                  verticalAlign: "middle",
                }}
              />
            ) : (
              "N/A"
            )}
          </p>
          <p style={{ marginBottom: "1rem" }}>
            Current Admin Status: <b>{foundUser.isAdmin ? "Yes" : "No"}</b>
          </p>

          <form onSubmit={handleAdminUpdateUser} className="admin-form">
            <div
              className="form-group checkbox-group"
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1.5rem",
              }}
            >
              <input
                type="checkbox"
                id="adminNewIsAdmin"
                checked={adminNewIsAdmin}
                onChange={(e) => setAdminNewIsAdmin(e.target.checked)}
                className="admin-checkbox"
                style={{
                  marginRight: "10px",
                  transform: "scale(1.2)",
                }}
              />
              <label htmlFor="adminNewIsAdmin" style={{ fontWeight: "bold" }}>
                Grant/Revoke Administrator Access
              </label>
            </div>

            {adminMessage && ( // Show message specifically for the update operation
              <p
                className={`message ${adminIsError ? "error" : "success"}`}
                style={{
                  color: adminIsError ? "#d32f2f" : "#388e3c",
                  marginTop: "1rem",
                  textAlign: "center",
                }}
              >
                {adminMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={adminIsLoading}
              className="admin-button"
              style={{
                padding: "10px 15px",
                backgroundColor: "#7b1e3b",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "bold",
                width: "100%",
              }}
            >
              {adminIsLoading
                ? "Updating..."
                : `Update ${foundUser.user.username}'s Admin Status`}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdminUpdateUser;
