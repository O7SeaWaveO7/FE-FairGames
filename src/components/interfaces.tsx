export interface User {
  username: string; // Primary key
  pfp: string | null; // Profile picture URL, or null if none
}

export interface LoginResult {
  user: User;
  isAdmin: boolean; // Indicates if the user has administrator privileges
}

export interface LogoutButtonProps {
  className?: string; // Optional CSS class for styling the button
}

// Define AdminModel with all admin sections
export type AdminModel =
  | "genres"
  | "approved-games"
  | "unapproved-games"
  | "users"
  | "reviews"; // Added 'reviews'

export interface LoginContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}
