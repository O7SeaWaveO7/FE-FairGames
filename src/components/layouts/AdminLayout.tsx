import { useState, JSX } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { AdminHeader } from "../Admin/AdminHeader";
import { AdminSidebar } from "../Admin/AdminSidebar";
import { AdminModel } from "../interfaces"; // Import AdminModel

export function AdminLayout(): JSX.Element {
  // Use the imported AdminModel type
  const [selectedModel, setSelectedModel] = useState<AdminModel>("genres");
  const navigate = useNavigate();

  const handleModelSwitch = (model: AdminModel) => {
    setSelectedModel(model);
    // Use a switch statement or if/else if for more specific navigation
    switch (model) {
      case "users":
        navigate(`/admin/users/update`); // Specific path for users
        break;
      case "reviews":
        navigate(`/admin/reviews/all`); // Assuming reviews have an 'all' or 'read' route
        break;
      default:
        navigate(`/admin/${model}/read`); // Default for genres, approved, unapproved games
        break;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#1e3a5f",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
      }}
    >
      {/* Header Section */}
      <div style={{ backgroundColor: "#7b1e3b", padding: "1rem 2rem" }}>
        <AdminHeader onModelSwitch={handleModelSwitch} />
      </div>

      {/* Main Section */}
      <main
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "row",
          gap: "1rem",
          padding: "1rem",
          alignItems: "flex-start", // Align the sidebar closer to the top
        }}
      >
        {/* Sidebar with labeled box */}
        <aside
          style={{
            width: "240px",
            backgroundColor: "#7b1e3b",
            padding: "1rem",
            borderRadius: "10px",
            height: "fit-content",
            flexShrink: 0,
            marginTop: "1rem", // Add a slight margin to position it higher
          }}
        >
          <div
            style={{
              backgroundColor: "#5a162b",
              padding: "0.5rem 1rem",
              borderRadius: "5px",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: "1rem",
            }}
          >
            Operations
          </div>
          <AdminSidebar selectedModel={selectedModel} />
        </aside>

        {/* Outlet content area */}
        <div
          style={{
            flex: 1,
            display: "flex", // Use flexbox for alignment
            justifyContent: "center", // Center horizontally
            alignItems: "flex-end", // Move content closer to the bottom
            paddingBottom: "4rem", // Increased padding at the bottom for more spacing
          }}
        >
          <section
            style={{
              flex: 1,
              padding: "2rem",
              paddingTop: "8rem", // add space above Outlet content
              maxWidth: "800px",
              width: "100%",
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              textAlign: "left",
            }}
          >
            <Outlet />
          </section>
        </div>
      </main>
    </div>
  );
}
