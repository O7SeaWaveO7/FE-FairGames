import { FormEvent, JSX, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../../App";

interface User {
  username: string; //Primary key
  pfp: HTMLImageElement | null;
}

interface LoginResult {
  user: User;
  isAdmin: boolean;
}

interface LogoutButtonProps {
  className?: string;
}

function LogoutButton({ className }: LogoutButtonProps): JSX.Element {
  const { setIsLoggedIn, setIsAdmin, setUser } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleLogout = async (event: FormEvent) => {
    event.preventDefault();

    const requestOptions = {
      method: "DELETE",
      credentials: "include" as RequestCredentials,
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    };

    try {
      const response = await fetch(
        "http://localhost:1339/users/logout",
        requestOptions
      );

      console.log("[FORM] Successfully logged out: ", response);
      setIsLoggedIn(false);
      setIsAdmin(false);
      setUser({ username: "", pfp: null });
      navigate("/user/login");
    } catch (error) {
      console.error("[FORM] Error logging out: ", error);
    }
  };

  return (
    <button onClick={handleLogout} className={className}>
      Logout
    </button>
  );
}

export { LogoutButton };
export type { User, LoginResult };
