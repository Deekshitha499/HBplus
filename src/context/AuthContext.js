
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithCredential,
  signOut,
} from "firebase/auth";

import { auth } from "../config/firebase";

import {
  isAllowedEmailDomain,
} from "../utils/domainValidation";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Monitor authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        try {
          if (currentUser) {
            // Verify email address
            const tokenResult = await currentUser.getIdTokenResult();

            const isVerified =
              tokenResult.claims.email_verified === true;

            // Check email verification and domain
            if (
              !isVerified ||
              !isAllowedEmailDomain(currentUser.email)
            ) {
              await signOut(auth);
              setUser(null);
              return;
            }

            setUser(currentUser);
          } else {
            setUser(null);
          }
        } catch (error) {
          console.error("Authentication state error:", error);
          await signOut(auth);
          setUser(null);
        } finally {
          setLoading(false);
        }
      }
    );

    return unsubscribe;
  }, []);

  // Google OAuth login
  const login = async (idToken) => {
    try {
      if (!idToken) {
        throw new Error(
          "Google authentication token is missing."
        );
      }

      // Create Firebase credential
      const credential =
        GoogleAuthProvider.credential(idToken);

      // Authenticate with Firebase
      const result = await signInWithCredential(
        auth,
        credential
      );

      const loggedInUser = result.user;

      // Check verified email
      const tokenResult =
        await loggedInUser.getIdTokenResult();

      if (tokenResult.claims.email_verified !== true) {
        await signOut(auth);

        throw new Error(
          "Please use a verified Google account."
        );
      }

      // Validate official email domain
      if (!isAllowedEmailDomain(loggedInUser.email)) {
        await signOut(auth);

        throw new Error(
          "Access restricted. Please login using your official domain email."
        );
      }

      setUser(loggedInUser);

      return loggedInUser;

    } catch (error) {
      console.error("Google login failed:", error);
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
