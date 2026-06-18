import { User } from "@/types";

const MOCK_USER: User = {
  id: "u1",
  name: "Client User",
  email: "client@exoduz.com",
  company: "NNPC Housing Scheme",
  role: "client",
};

export const login = async (email: string, password: string): Promise<{ token: string; user: User }> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (email === "client@exoduz.com" && password === "demo123") {
    const token = "mock-jwt-token-" + Date.now();
    localStorage.setItem("exoduz_token", token);
    localStorage.setItem("exoduz_user", JSON.stringify(MOCK_USER));
    return { token, user: MOCK_USER };
  } else {
    throw new Error("Invalid email or password");
  }
};

export const logout = (): void => {
  localStorage.removeItem("exoduz_token");
  localStorage.removeItem("exoduz_user");
  window.location.href = "/";
};

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("exoduz_token");
};

export const getUser = (): User | null => {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem("exoduz_user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = (): boolean => {
  return !!getToken();
};
