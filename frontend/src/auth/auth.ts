// auth.ts
export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

export const setToken = (token: string): void => {
  localStorage.setItem("token", token);
};

export const clearToken = (): void => {
  localStorage.removeItem("token");
};

export const validateToken = async (): Promise<boolean> => {
  const token = getToken();
  if (!token) return false;

  try {
    const res = await fetch("http://127.0.0.1:8000/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.ok;
  } catch (error) {
    console.error("Token validation error:", error);
    return false;
  }
};
