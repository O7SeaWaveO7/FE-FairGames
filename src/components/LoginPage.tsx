import { JSX } from "react";
import { LoginForm } from "./Login/LoginForm";
import "./LoginPageCss.css";

export default function LoginPage(): JSX.Element {
  return (
    <div className="login-page-container">
      <div className="login-page-image-container">
        <img
          src="/LoginImage_HighRes.jpeg"
          alt="Login visual"
          className="login-image"
        />
      </div>
      <div className="login-page-form">
        <div className="site-title-container">
          <h1 className="site-title">Fair Games</h1>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
