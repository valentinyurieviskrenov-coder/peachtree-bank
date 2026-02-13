import { getToken, clearToken } from "../auth/auth";

export const authFetch = async (url: string, options: RequestInit = {}) => {
  const token = getToken();

  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
  });

  // ⭐ ако token е невалиден
  if (res.status === 401) {
    clearToken();

    window.location.href = "/login"; // глобален redirect
    throw new Error("Unauthorized");
  }

  return res;
};
