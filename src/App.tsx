import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { createContext, useState } from "react";
import { JSX } from "react";
import { AdminLayout } from "./components/layouts/AdminLayout.tsx";
import HomePage from "./components/HomePage.tsx";
import {
  AddUnapporvedGameUI,
  AdminUnapporvedGameUI,
} from "./components/GameModel/AddUnapprovedGamesPages";
import { AddGenreUI } from "./components/GenreFolder/AddGenrePage";
import { PublicHeader } from "./components/PublicHeader";
import UserPage from "./components/UserPage.tsx";

//Genre imports
import { FindGenreUI } from "./components/GenreFolder/SingleGenrePage";
import { AllGenre } from "./components/GenreFolder/AllGenre";
import { DeleteGenreUI } from "./components/GenreFolder/DeleteGenrePage";
import { UpdateGenre } from "./components/GenreFolder/UpdateGenrePage";

// Import Unapporved/Approved
import {
  ReadSingleApproveGameUI,
  ReadSingleUnapproveGameUI,
} from "./components/GameModel/ReadGamePage";
import {
  AllApprovedGamesUI,
  AllUnapprovedGamesUI,
} from "./components/GameModel/ListGamesPage";
import {
  UpdateApprovedGameUI,
  UpdateUnapprovedGameUI,
} from "./components/GameModel/UpdateGamePage";
import {
  DeleteApprovedGameUI,
  DeleteUnapprovedGameUI,
} from "./components/GameModel/DeleteGamePage.tsx";
import LoginPage from "./components/LoginPage.tsx";
import { ApprovedGamesPage } from "./components/GameModel/AddApprovedGamePage.tsx";

import GamePage from "./components/DisplayGame.tsx";
import AddReviewPage from "./components/ReviewModel/AddReviewPage.tsx";
import AboutUs from "./components/AboutUs.tsx";

// IMPORTANT: Import your interfaces from the shared file!
import { User, LoginContextType } from "./components/interfaces.tsx"; // Make sure this path is correct!

// Import the specific components
import UpdateProfile from "./components/Login/UpdateUser.tsx";
import AdminUpdatePage from "./components/Login/AdminUserUpdate.tsx";

// REMOVE any duplicate interface definitions from App.tsx if they exist here!
// For example, remove:
// export interface LoginContextType { ... }
// interface User { ... }

export const LoginContext = createContext<LoginContextType>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  isAdmin: false,
  setIsAdmin: () => {},
  user: { username: "", pfp: null },
  setUser: () => {},
});

function App(): JSX.Element {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<User>({ username: "", pfp: null });

  const loginData: LoginContextType = {
    isLoggedIn,
    setIsLoggedIn,
    isAdmin,
    setIsAdmin,
    user,
    setUser,
  };

  const location = useLocation();
  const hideHeader = location.pathname === "/user/login";

  return (
    <LoginContext.Provider value={loginData}>
      {!hideHeader && <PublicHeader />}

      <Routes>
        {/* Public routes - accessible to everyone */}
        <Route path="/" element={<HomePage />} />
        <Route path="/user/login" element={<LoginPage />} />
        <Route path="/games/:gameId" element={<GamePage />} />
        <Route path="/about" element={<AboutUs />} />

        {/* Protected routes - only for logged in users */}
        {isLoggedIn ? (
          <>
            <Route path="/submit" element={<AddUnapporvedGameUI />} />
            <Route path="/user" element={<UserPage />} />
            {/* The general user's profile update route */}
            <Route
              path="/user/profile/update"
              element={<UpdateProfile />}
            />{" "}
            {/* <-- Add/Adjust this route */}
            <Route path="/reviews/:gameId" element={<AddReviewPage />} />
            <Route
              path="/admin"
              element={isAdmin ? <AdminLayout /> : <Navigate to="/" replace />}
            >
              <Route index element={<Navigate to="genres/read" replace />} />
              <Route path="genres/create" element={<AddGenreUI />} />
              <Route path="genres/all" element={<AllGenre />} />
              <Route path="genres/read" element={<FindGenreUI />} />
              <Route path="genres/update" element={<UpdateGenre />} />
              <Route path="genres/delete" element={<DeleteGenreUI />} />
              <Route
                path="approved-games/create"
                element={<ApprovedGamesPage />}
              />
              <Route
                path="approved-games/all"
                element={<AllApprovedGamesUI />}
              />
              <Route
                path="approved-games/read"
                element={<ReadSingleApproveGameUI />}
              />
              <Route
                path="approved-games/update"
                element={<UpdateApprovedGameUI />}
              />
              <Route
                path="approved-games/delete"
                element={<DeleteApprovedGameUI />}
              />
              <Route
                path="unapproved-games/create"
                element={<AdminUnapporvedGameUI />}
              />
              <Route
                path="unapproved-games/all"
                element={<AllUnapprovedGamesUI />}
              />
              <Route
                path="unapproved-games/read"
                element={<ReadSingleUnapproveGameUI />}
              />
              <Route
                path="unapproved-games/update"
                element={<UpdateUnapprovedGameUI />}
              />
              <Route
                path="unapproved-games/delete"
                element={<DeleteUnapprovedGameUI />}
              />

              <Route path="users/update" element={<AdminUpdatePage />} />

              <Route
                path="reviews/all"
                element={<div>All Reviews Admin Page</div>}
              />
              <Route
                path="reviews/read"
                element={<div>Read Single Review Admin Page</div>}
              />
              <Route
                path="reviews/update"
                element={<div>Update Review Admin Page</div>}
              />
              <Route
                path="reviews/delete"
                element={<div>Delete Review Admin Page</div>}
              />
            </Route>
          </>
        ) : (
          // For non-logged-in users, redirect protected routes to login
          <>
            <Route
              path="/submit"
              element={<Navigate to="/user/login" replace />}
            />
            <Route
              path="/user"
              element={<Navigate to="/user/login" replace />}
            />
            <Route
              path="/user/profile/update" // Also redirect if not logged in
              element={<Navigate to="/user/login" replace />}
            />
            <Route
              path="/games/:gameId"
              element={<Navigate to="/user/login" replace />}
            />
            <Route
              path="/reviews/:gameId"
              element={<Navigate to="/user/login" replace />}
            />
            <Route
              path="/admin/*"
              element={<Navigate to="/user/login" replace />}
            />
          </>
        )}

        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </LoginContext.Provider>
  );
}

export default App;
