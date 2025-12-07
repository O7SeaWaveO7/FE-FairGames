import { JSX } from "react";
import NavButton from "../NavButton.tsx"; // Adjust path as needed
import { AdminModel } from "../interfaces.tsx"; // Import AdminModel

interface AdminSidebarProps {
  selectedModel: AdminModel; // Use AdminModel here
}

export function AdminSidebar({
  selectedModel,
}: AdminSidebarProps): JSX.Element {
  return (
    <aside
      style={{
        width: "200px",
        backgroundColor: "#7b1e3b",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: 0.5,
      }}
    >
      {/* Conditional rendering based on selectedModel */}
      {selectedModel === "users" ? (
        // Only show Read, Update, Delete for users
        <>
          {/* Note: UpdateProfile handles read/search for individual users */}
          <NavButton
            to={`/admin/${selectedModel}/update`}
            label="Update Users"
          />
          <NavButton
            to={`/admin/${selectedModel}/delete`}
            label="Delete Users"
          />
        </>
      ) : selectedModel === "reviews" ? (
        // Show Read and Delete for reviews (assuming no create/update review directly here)
        <>
          <NavButton to={`/admin/${selectedModel}/all`} label="All Reviews" />
          <NavButton to={`/admin/${selectedModel}/read`} label="Read Review" />
          <NavButton
            to={`/admin/${selectedModel}/delete`}
            label="Delete Review"
          />
        </>
      ) : (
        // Show all options for other models (genres, approved games, unapproved games)
        <>
          <NavButton to={`/admin/${selectedModel}/create`} label="Create" />
          <NavButton to={`/admin/${selectedModel}/read`} label="Read" />
          <NavButton to={`/admin/${selectedModel}/all`} label="All" />
          <NavButton to={`/admin/${selectedModel}/update`} label="Update" />
          <NavButton to={`/admin/${selectedModel}/delete`} label="Delete" />
        </>
      )}
    </aside>
  );
}
