import { NavLink, useResolvedPath, useMatch } from "react-router-dom";
import { JSX } from "react";

interface NavButtonProps {
  to?: string; // Optional if using onClick
  label: string;
  onClick?: () => void;
}

/**
 * A styled navigation button that behaves like a link (via `to`) or just a button (via `onClick`).
 * Highlights when active and optionally handles clicks directly.
 */
function NavButton({ to, label, onClick }: NavButtonProps): JSX.Element {
  let isActive = false;
  /*
  if (to) {
    const resolved = useResolvedPath(to);
    const match = useMatch({ path: resolved.pathname, end: true });
    isActive = !!match;
  }
*/
  const resolved = useResolvedPath(to || "/");
  const match = useMatch({ path: resolved.pathname, end: true });
  isActive = !!match;

  const baseStyle: React.CSSProperties = {
    border: "none",
    color: "white",
    padding: "10px 20px",
    textAlign: "center",
    textDecoration: "none",
    display: "inline-block",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "8px",
    margin: "5px 0",
  };

  const activeStyle: React.CSSProperties = {
    ...baseStyle,
    textDecoration: label === "Logout" ? "none" : "underline",
    backgroundColor: label === "Logout" ? "#7f2f3c" : baseStyle.backgroundColor,
    color: "white",
  };

  const finalStyle = isActive ? activeStyle : baseStyle;

  // If no "to", render as a <button>-like <span>
  if (!to) {
    return (
      <span
        role="button"
        tabIndex={0}
        style={finalStyle}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter") onClick?.();
        }}
      >
        {label}
      </span>
    );
  }

  return (
    <NavLink to={to} onClick={onClick} style={finalStyle}>
      {label}
    </NavLink>
  );
}

export default NavButton;
