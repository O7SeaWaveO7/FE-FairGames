import { FormEvent, JSX, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../../App";
import "../LoginFormCss.css";

interface User {
  username: string;
  pfp: string | null;
}

interface LoginResult {
  user: User;
  isAdmin: boolean;
}

function LoginForm(): JSX.Element {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isCreatingAccount, setIsCreatingAccount] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { setIsLoggedIn, setIsAdmin, setUser } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isCreatingAccount && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const url = isCreatingAccount
      ? "http://localhost:1339/users"
      : "http://localhost:1339/users/login";

    const body = isCreatingAccount
      ? { username, password, pfp: null, isAdmin: false }
      : { username, password };

    const requestOptions = {
      method: "POST",
      credentials: "include" as RequestCredentials,
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    };

    try {
      const response = await fetch(url, requestOptions);

      if (!response.ok) {
        if (response.status === 400) {
          const text = await response.text();
          setError(
            text ||
              (isCreatingAccount
                ? "Invalid input. Could not create account."
                : "Invalid credentials. Please try again.")
          );
        } else if (response.status === 500) {
          setError("Server error. Please try again later.");
        } else {
          const text = await response.text();
          setError(text || "Unexpected error occurred.");
        }
        return;
      }

      const result = (await response.json()) as LoginResult;
      setIsLoggedIn(true);
      setIsAdmin(result.isAdmin);
      setUser(result.user);
      setError(null);
      navigate("/");
    } catch (error: unknown) {
      setError((error as Error).message || "An error occurred.");
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2 className="form-title">
        {isCreatingAccount ? "Create Account" : "Login"}
      </h2>

      <input
        className="login-input"
        type="text"
        name="userField"
        placeholder="Enter username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        className="login-input"
        type="password"
        name="passwordField"
        placeholder="Enter password..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {isCreatingAccount && (
        <input
          className="login-input"
          type="password"
          name="confirmPasswordField"
          placeholder="Confirm password..."
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
      )}

      {error && <p className="error-message">{error}</p>}

      <button className="login-button" type="submit">
        {isCreatingAccount ? "Create" : "Login"}
      </button>

      <p className="toggle-link">
        {isCreatingAccount
          ? "Already have an account?"
          : "Don't have an account?"}{" "}
        <span onClick={() => setIsCreatingAccount(!isCreatingAccount)}>
          {isCreatingAccount ? "Login here" : "Create one"}
        </span>
      </p>
    </form>
  );
}

export { LoginForm };
export type { User, LoginResult };
