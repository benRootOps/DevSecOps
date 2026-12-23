import axios from "axios";

const API_BASE_URL = "/api";

// Créer une instance axios pour l'admin
const axiosAdmin = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur de requête (ajouter le token automatiquement)
axiosAdmin.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Intercepteur de réponse (gérer les erreurs 401)
axiosAdmin.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si erreur 401 et on n'a pas déjà tenté de refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refresh_token");

      if (refreshToken) {
        try {
          // Tenter de rafraîchir le token
          const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
            refresh: refreshToken,
          });

          const { access } = response.data;

          // Sauvegarder le nouveau token
          localStorage.setItem("access_token", access);

          // Réessayer la requête originale avec le nouveau token
          originalRequest.headers["Authorization"] = `Bearer ${access}`;
          return axiosAdmin(originalRequest);
        } catch (refreshError) {
          // Si le refresh échoue, déconnecter l'utilisateur
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
          window.location.href = "/";
          return Promise.reject(refreshError);
        }
      } else {
        // Pas de refresh token, rediriger vers login
        window.location.href = "/";
      }
    }

    return Promise.reject(error);
  },
);

export default axiosAdmin;
