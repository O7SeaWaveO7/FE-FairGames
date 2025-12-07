import { JSX, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavButton from "./NavButton.tsx";
import { LoginContext } from "../App.tsx";

export function PublicHeader(): JSX.Element | null {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const { isLoggedIn, isAdmin, setIsLoggedIn, setIsAdmin, setUser } =
    useContext(LoginContext);

  // Don't render the header at all if we're on an admin route
  if (isAdmin && isAdminRoute) {
    return null;
  }

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      // Reset login state
      setIsLoggedIn(false);
      setIsAdmin(false);
      setUser({ username: "", pfp: null });
      // Navigate to home page after logout
      navigate("/");
    }
  };

  return (
    <header
      style={{
        padding: "1rem",
        backgroundColor: "#7c2231",
        display: "flex",
        gap: "1rem",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/*Logo */}
      <span
        style={{
          padding: "1rem",
          fontWeight: "bold",
          fontSize: "1.5rem",
          color: "#fff",
          marginRight: "30rem",
          fontFamily: "Arial, sans-serif",
        }}
      >
        Fair Games
      </span>

      {/* If NOT logged in, show Home, About Us, and Login */}
      {!isLoggedIn && (
        <>
          <NavButton to="/" label="Home" />
          <NavButton to="/about" label="About Us" /> {/* Added About Us */}
          <NavButton to="/user/login" label="Login" />
        </>
      )}

      {/* If logged in and admin, show Home, About Us, Admin, and Logout */}
      {isLoggedIn && isAdmin && (
        <>
          <NavButton to="/" label="Home" />
          <NavButton to="/admin" label="Admin" />
          <NavButton to="/about" label="About Us" />
          <NavButton to="#" label="Logout" onClick={handleLogout} />
        </>
      )}

      {/* If logged in and not admin, show Home, About Us, Submit, My Games, Profile, and Logout */}
      {isLoggedIn && !isAdmin && (
        <>
          <NavButton to="/" label="Home" />
          <NavButton to="/submit" label="Submit" />
          <NavButton to="/user" label="Profile" />
          <NavButton to="/about" label="About Us" />
          <NavButton to="#" label="Logout" onClick={handleLogout} />
        </>
      )}
    </header>
  );
}
