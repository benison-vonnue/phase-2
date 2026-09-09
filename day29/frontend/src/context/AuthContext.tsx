import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { fetchUser, loginUser } from "../utils/fetch";
import { getToken, removeToken, setToken } from "../utils/tokenStorage";
import type { LoginRequestBody, User } from "../types/index.types";

interface JsonResponse {
  payload: User;
  token: string;
}

interface AuthContextType {
  isLoading: boolean;
  user: User | null;
  userToken: string | null;
  loginAction: (data: LoginRequestBody, rememberMe: boolean) => void;
  logOutAction: () => void;
}
export const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [userToken, setUserToken] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = getToken();
    if (token) {
      setUserToken(token);
      fetchUser({ token: token })
        .then((res) => res.json())
        .then((data) => {
          setUser({
            id: (data as { payload: User }).payload.id,
            role: "USER",
          });
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const loginAction = async (data: LoginRequestBody, rememberMe: boolean) => {
    try {
      const response = await loginUser(data);
      if (!response.ok) {
        throw new Error("authentication failed");
      }
      const json = await response.json();
      const { payload, token } = json as JsonResponse;
      setUser(payload);
      setUserToken(token);
      setToken(token, rememberMe);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  const logOutAction = () => {
    setUser(null);
    setUserToken(null);
    removeToken();
  };

  return (
    <AuthContext
      value={{ isLoading, user, userToken, loginAction, logOutAction }}
    >
      {children}
    </AuthContext>
  );
};

export default AuthProvider;
