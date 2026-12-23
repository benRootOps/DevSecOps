import React, { useContext } from "react";
import { RegisterContext } from "../../../CONTEXT/context inscription/registerContext";
import { Shield, CheckCircle } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  brown: "#78350F",
};

export default function AdminRegisterForm() {
  const { state, handleChange, loading } = useContext(RegisterContext);

  const handleSubmit = async (e) => {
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

    // Appel API pour créer l'administrateur
    try {
      // Simuler l'appel API
      console.log("Inscription administrateur:", state);

      // En production, faire l'appel réel

      const response = await fetch(
        "/api/auth/register/administrateur/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nom: state.nom,
            prenom: state.prenom,
            date_naissance: state.date_naissance,
            lieu_naissance: state.lieu_naissance,
            email: state.email,
            password: state.password,
          }),
        }
      );
      toast.success(
        "Inscription administrateur réussie ! Votre compte doit être validé par un super-admin."
      );
      if (response.ok) {
        const data = await response.json();
        alert("Inscription réussie ! En attente de validation.");
      }
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec icône Admin */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
              }}
            >
              <Shield className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: colors.blue }}>
          Inscription Administrateur
        </h2>
        <p className="text-gray-600">
          Accès réservé au personnel administratif de l'ISSAM
        </p>
      </div>

      {/* Message d'information */}
      <div
        className="p-4 rounded-lg border-l-4 mb-6"
        style={{
          backgroundColor: "#FEF3C7",
          borderColor: colors.yellow,
        }}
      >
        <div className="flex items-start">
          <Shield
            className="w-5 h-5 mr-3 mt-0.5"
            style={{ color: colors.blue }}
          />
          <div className="text-sm">
            <p className="font-semibold mb-1" style={{ color: colors.blue }}>
              Note importante
            </p>
            <p className="text-gray-700">
              Votre compte administrateur sera soumis à validation par un
              super-administrateur avant d'être activé.
            </p>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4" style={{ color: colors.blue }}>
        Informations Personnelles
      </h3>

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
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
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
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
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
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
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
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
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
            Email professionnel <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="admin@issam.com"
            required
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-1">
            Utilisez votre email professionnel ISSAM
          </p>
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
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="••••••••"
            required
            minLength={6}
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
        </div>
      </div>

      {/* Section privilèges */}
      <div
        className="mt-6 p-4 rounded-lg border"
        style={{ borderColor: colors.blue, backgroundColor: "#EFF6FF" }}
      >
        <h4 className="font-semibold mb-2" style={{ color: colors.blue }}>
          🔐 Privilèges Administrateur
        </h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✓ Gestion des enseignants</li>
          <li>✓ Gestion des étudiants</li>
          <li>✓ Gestion des notes et évaluations</li>
          <li>✓ Génération de rapports</li>
          <li>✓ Configuration du système</li>
        </ul>
      </div>

      {/* Conditions d'utilisation */}
      <div className="flex items-start gap-3 mt-4">
        <input
          type="checkbox"
          id="terms"
          required
          className="mt-1 w-4 h-4"
          style={{ accentColor: colors.blue }}
        />
        <label htmlFor="terms" className="text-sm text-gray-700">
          J'accepte les{" "}
          <span className="font-semibold" style={{ color: colors.blue }}>
            conditions d'utilisation
          </span>{" "}
          et je m'engage à respecter la confidentialité des données de
          l'établissement.
        </label>
      </div>

      {/* Bouton Inscription */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center gap-2"
          style={{
            background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
          }}
        >
          {loading ? (
            <>
              <span className="animate-spin">⏳</span>
              Inscription en cours...
            </>
          ) : (
            <>
              <Shield className="w-5 h-5" />
              S'inscrire comme Administrateur
            </>
          )}
        </button>
      </div>

      {/* Note de sécurité */}
      <p className="text-xs text-gray-500 text-center mt-4">
        🔒 Vos informations sont sécurisées et ne seront utilisées que dans le
        cadre de votre fonction administrative
      </p>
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
