// src/utils/api.js
const fetchWithAuth = async (url, options = {}) => {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      ...(options.headers || {}),
    },
  });

  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem("token");
    window.location.href = "/"; // bounce back to login
    throw new Error("Unauthorized");
  }

  return res.json();
};

export default fetchWithAuth;
