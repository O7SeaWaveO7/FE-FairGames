import { JSX } from "react";
import NavButton from "../NavButton.tsx"; // Adjust path as needed
import { AdminModel } from "../interfaces.tsx"; // Import AdminModel

interface AdminHeaderProps {
  onModelSwitch: (model: AdminModel) => void; // Use AdminModel here
}

export function AdminHeader({ onModelSwitch }: AdminHeaderProps): JSX.Element {
  return (
    <header
      style={{
        backgroundColor: "#7b1e3b",
        padding: "1rem",
        display: "flex",
        gap: "1rem",
      }}
    >
      <NavButton to="/" label="Home" />
      <NavButton
        to="/admin/genres/read"
        label="Genres"
        onClick={() => onModelSwitch("genres")}
      />
      <NavButton
        to="/admin/approved-games/read"
        label="Approved Games"
        onClick={() => onModelSwitch("approved-games")}
      />
      <NavButton
        to="/admin/unapproved-games/read"
        label="Unapproved Games"
        onClick={() => onModelSwitch("unapproved-games")}
      />
      <NavButton
        to="/admin/users/update" // Changed to update as per your design
        label="Users" // Label can be "Manage Users" or just "Users"
        onClick={() => onModelSwitch("users")}
      />
      <NavButton
        to="/admin/reviews/all" // Assuming you'll have an "all" or "read" route for reviews
        label="Reviews"
        onClick={() => onModelSwitch("reviews")}
      />
    </header>
  );
}
