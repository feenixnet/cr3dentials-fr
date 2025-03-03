"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { PrivyProvider, usePrivy } from "@privy-io/react-auth";
import axios from "axios";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PropsWithChildren } from "react";
import useApi from "@/hooks/useApi";
const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const Provider = ({ children }: PropsWithChildren) => {
  const { user, authenticated, ready, getAccessToken } = usePrivy();
  const [authToken, setAuthToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getUserApi = useApi({
    key: ["login"],
    method: "GET",
    url: "/user/me",
  }).get;

  // Function to fetch and store the token
  const fetchToken = async () => {
    try {
      if (authenticated && user) {
        // Get token from Privy
        const token = await getAccessToken();
        if (token) {
          localStorage.setItem("token", token);
          const response = await getUserApi?.refetch();

          if (response.data.valid) {
            setAuthToken(token);
          } else {
            setError("Token validation failed");
          }
        } else {
          localStorage.removeItem("token");
        }
      } else {
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.error("Error fetching or validating token:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // When Privy authentication state changes, update our token
  useEffect(() => {
    if (ready && authenticated && user) {
      fetchToken();
    }
  }, [authenticated, user, ready]);

  // Function to manually refresh the token
  const refreshToken = async () => {
    setLoading(true);
    await fetchToken();
  };

  // Function to sign out from our app
  const signOut = async () => {
    setAuthToken(null);
    setError(null);
    // Any additional cleanup can go here
  };

  // Value to be provided by the context
  const value = {
    user,
    authenticated,
    authToken,
    loading,
    error,
    refreshToken,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default Provider;
