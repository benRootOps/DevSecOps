import React, { useContext } from "react";
import { RegisterContext } from "../../../CONTEXT/context inscription/registerContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  brown: "#78350F",
};

function PersonalInfo() {
  const { state, handleChange, nextStep, loading } =
    useContext(RegisterContext);

  const handleNext = (e) => {
    e.preventDefault();

    // Validation
    if (!state.nom.trim()) {
      toast.error("Veuillez entrer votre nom");
      return;
    }
    if (!state.prenom.trim()) {
      toast.error("Veuillez entrer votre prénom");
      return;
    }
    if (!state.email.trim()) {
      toast.error("Veuillez entrer votre email");
      return;
    }
    if (!state.password || state.password.length < 6) {
      toast.error("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(state.email)) {
      toast.error("Veuillez entrer un email valide");
      return;
    }

    nextStep();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
        Informations Personnelles
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nom */}
        <div>
          <label
            htmlFor="nom"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Nom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={state.nom}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            placeholder="Votre nom"
            required
            disabled={loading}
          />
        </div>

        {/* Prénom */}
        <div>
          <label
            htmlFor="prenom"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Prénom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            value={state.prenom}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            placeholder="Votre prénom"
            required
            disabled={loading}
          />
        </div>

        {/* Date de naissance */}
        <div>
          <label
            htmlFor="date_naissance"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Date de naissance
          </label>
          <input
            type="date"
            id="date_naissance"
            name="date_naissance"
            value={state.date_naissance}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            disabled={loading}
          />
        </div>

        {/* Lieu de naissance */}
        <div>
          <label
            htmlFor="lieu_naissance"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Lieu de naissance
          </label>
          <input
            type="text"
            id="lieu_naissance"
            name="lieu_naissance"
            value={state.lieu_naissance}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            placeholder="Votre lieu de naissance"
            disabled={loading}
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            placeholder="exemple@issam.com"
            required
            disabled={loading}
          />
        </div>

        {/* Mot de passe */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium mb-1"
            style={{ color: colors.brown }}
          >
            Mot de passe <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={state.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500 transition-colors"
            placeholder="••••••••"
            required
            minLength={6}
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
        </div>
      </div>

      {/* Bouton Suivant */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleNext}
          disabled={loading}
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: colors.yellow }}
        >
          {loading ? "Chargement..." : "Suivant →"}
        </button>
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
        theme="dark"
      />
    </div>
  );
}
export default PersonalInfo;
