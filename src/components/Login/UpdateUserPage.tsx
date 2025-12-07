import { JSX } from "react";
import UpdateProfile from "./UpdateUser";

export function UpdateUserPage(): JSX.Element {
  return (
    <div
      style={{
        padding: "2rem",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Update User</h1>
      <UpdateProfile />
    </div>
  );
}
