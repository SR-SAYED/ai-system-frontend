import { api } from "./client";

export const login = (data) => api("/login", "POST", data);
export const register = (data) => api("/register", "POST", data);
