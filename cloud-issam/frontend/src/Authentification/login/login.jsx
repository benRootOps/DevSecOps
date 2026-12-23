import React, { useState } from "react";
import {
  Cloud,
  GraduationCap,
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Composant Logo animé
function AnimatedLogo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      <div className="relative">
        <Cloud className="w-12 h-12 text-blue-600 animate-pulse" />
        <Sparkles className="w-6 h-6 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
      </div>
      <div className="relative">
        <h1
          className="text-5xl font-extrabold tracking-tight"
          style={{
            background: `linear-gradient(135deg, ${colors.blue} 0%, ${colors.yellow} 50%, ${colors.blue} 100%)`,
            backgroundSize: "200% 200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "gradient 3s ease infinite",
          }}
        >
          CLOUD ISSAM
        </h1>
        <div
          className="absolute -bottom-1 left-0 right-0 h-1 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${colors.yellow}, ${colors.blue})`,
            animation: "shimmer 2s ease-in-out infinite",
          }}
        />
      </div>
      <GraduationCap className="w-12 h-12 text-yellow-500 animate-pulse" />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 1; transform: translateX(-100%); }
          50% { opacity: 0.7; transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "marie.fotso@issam.cm",
    password: "password123",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.email.trim()) {
      setError("Veuillez entrer votre email");
      return;
    }
    if (!formData.password) {
      setError("Veuillez entrer votre mot de passe");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("/api/auth/login/", formData);

      // Avec Axios, si on arrive ici, la requête a réussi
      console.log("Connexion réussie, rôle :", response.data.user.role);

      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success("Connexion réussie !");

      if (response.data.user.role === "enseignant") {
        window.location.href = "/enseignant";
      } else {
        console.log("dashboard admin");
        window.location.href = "/admin";
      }
    } catch (error) {
      console.error("Erreur:", error);

      if (error.response) {
        // Le serveur a répondu avec un code d'erreur
        const serverErrorMessage =
          error.response.data?.message || "Erreur de connexion";
        const status = error.response.status;

        if ([401, 403, 404, 422, 423, 429].includes(status)) {
          toast.info(`❌ ${serverErrorMessage}`);
        } else if (status === 500) {
          toast.error(`❌ ${serverErrorMessage}`);
        }

        setError(serverErrorMessage);
      } else if (error.request) {
        // La requête a été envoyée mais pas de réponse
        setError("Impossible de contacter le serveur");
        toast.error("❌ Serveur inaccessible");
      } else {
        // Erreur lors de la configuration de la requête
        setError("Erreur de connexion. Veuillez réessayer.");
        toast.error("❌ Erreur inattendue");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen py-8 px-4 relative overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: colors.gray }}
    >
      {/* Éléments décoratifs animés */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.yellow }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.blue, animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
        style={{ background: colors.yellow, animationDelay: "2s" }}
      />

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          {/* Logo et titre animés */}
          <div className="text-center mb-8">
            <AnimatedLogo />
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: colors.blue }}
            >
              CONNEXION
            </h2>
            <p className="text-gray-600">Accédez à votre espace personnelle</p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg animate-shake">
              <div className="flex items-center">
                <span className="text-xl mr-2">⚠️</span>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Formulaire */}
          <div className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: colors.brown }}
              >
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
                  placeholder="votre.email@issam.com"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{ color: colors.brown }}
              >
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
                  placeholder="••••••••"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Mot de passe oublié */}
            <div className="text-right">
              <button
                type="button"
                className="text-sm hover:underline transition-all"
                style={{ color: colors.blue }}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Bouton Connexion */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`,
              }}
            >
              {loading ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Connexion en cours...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Se connecter
                </>
              )}
            </button>

            {/* Séparateur */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">OU</span>
              </div>
            </div>

            {/* Bouton Inscription */}
            <button
              type="button"
              onClick={() => (window.location.href = "/register")}
              className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 border-2 hover:bg-gray-50 transition-colors"
              style={{
                borderColor: colors.blue,
                color: colors.blue,
              }}
            >
              <UserPlus className="w-5 h-5" />
              Créer un compte
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
            <p className="flex items-center justify-center gap-2">
              <Cloud className="w-4 h-4" />© 2026 CLOUD ISSAM
            </p>
            <p className="mt-1">Plateforme de gestion académique</p>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
