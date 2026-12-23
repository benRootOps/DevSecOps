import React, { createContext, useReducer, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { sendOtpEmail } from "../../utils/sendOtpEmail";

// Configuration de l'API Django
const API_BASE_URL = "/api";

// Création du contexte
export const RegisterContext = createContext();

// État initial
const initialState = {
  // Étape 1
  nom: "jhon",
  prenom: "dou",
  date_naissance: "",
  lieu_naissance: "Douala",
  email: "do@gmail.com",
  password: "Admin237!",

  // Étape 2
  niveau: "",
  filiere: "",
  specialites: [],

  // Étape 3
  matieres: [],
};

// Réducteur
const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE":
      return { ...state, [action.champ]: action.value };

    case "UPDATE_ARRAY":
      return { ...state, [action.champ]: action.value };

    case "RESET":
      return initialState;

    default:
      return state;
  }
};

// Provider
export function RegisterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [etape, setEtape] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Options venant du backend
  const [options, setOptions] = useState({
    niveaux: [],
    filieres: [],
    specialites: [],
    matieres: [],
  });

  // Fonction pour mettre à jour un champ simple
  const handleChange = useCallback((e) => {
    dispatch({
      type: "UPDATE",
      champ: e.target.name,
      value: e.target.value,
    });
  }, []);

  // Fonction pour mettre à jour un tableau
  const handleArrayChange = useCallback((champ, value) => {
    dispatch({
      type: "UPDATE_ARRAY",
      champ,
      value,
    });
  }, []);

  // Navigation entre étapes
  const nextStep = () => setEtape((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setEtape((prev) => Math.max(prev - 1, 1));

  // Réinitialiser le formulaire
  const resetForm = useCallback(() => {
    dispatch({ type: "RESET" });
    setEtape(1);
    setError(null);
  }, []);

  // 1. Récupérer les options initiales (niveaux, filières, spécialités)
  const fetchOptions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/form-data/`);

      setOptions({
        niveaux: response.data.niveaux.map((n) => n.nom) || [],
        filieres: response.data.filieres.map((f) => f.nom) || [],
        specialites: response.data.specialites || [],
        matieres: [],
      });

      console.log("Options chargées:", response.data);
    } catch (err) {
      setError("Erreur lors du chargement des options");
      console.error("❌ Erreur fetchOptions:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Récupérer les matières filtrées selon niveau, filière et spécialités
  const fetchMatieres = useCallback(async () => {
    setLoading(true);
    setError(null);

    console.log("Données envoyées à Django:");
    console.log({
      niveau: state.niveau,
      filiere: state.filiere,
      specialites: state.specialites,
    });

    try {
      const response = await axios.post(`${API_BASE_URL}/matieres/filter/`, {
        niveau: state.niveau,
        filiere: state.filiere,
        specialites: state.specialites,
      });

      console.log("Réponse de Django:", response.data);

      setOptions((prev) => ({
        ...prev,
        matieres: response.data.matieres || [],
      }));
      return true;
    } catch (err) {
      setError("Erreur lors du chargement des matières");
      console.error("Erreur fetchMatieres:", err);
      console.error("Détails erreur:", err.response?.data);
      return false;
    } finally {
      setLoading(false);
    }
  }, [state.niveau, state.filiere, state.specialites]);

  // 3. Soumission de l'inscription — avec envoi OTP via EmailJS (best-effort)
  const handleSubmit = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/register/enseignant/`,
        {
          nom: state.nom,
          prenom: state.prenom,
          date_naissance: state.date_naissance,
          lieu_naissance: state.lieu_naissance,
          email: state.email,
          password: state.password,
          niveau: state.niveau,
          filiere: state.filiere,
          specialites: state.specialites,
          matieres: state.matieres,
        },
      );

      console.log("✅ Inscription réussie:", response.data);

      if (
        response.data.status ||
        response.status === 200 ||
        response.status === 201
      ) {
        const email = response.data.email || state.email;
        const otpCode = response.data.otp_code;

        console.log("📧 Redirection vers OTP avec:", { email, otpCode });

        // 🔑 Toujours visible en console — utile en dev, connecté ou non
        console.log(
          `%c🔑 CODE OTP (dev): ${otpCode}`,
          "color:#1E40AF; font-weight:bold; font-size:14px;",
        );

        // Envoi réel via EmailJS — best-effort, ne bloque jamais le flux d'inscription
        try {
          const emailResult = await sendOtpEmail(email, state.prenom, otpCode);
          if (emailResult.success) {
            console.log("📧 Email OTP envoyé avec succès à", email);
          } else {
            console.warn(
              "⚠️ Envoi EmailJS échoué (pas de connexion ?), code affiché en console uniquement.",
            );
          }
        } catch (emailErr) {
          console.warn(
            "⚠️ EmailJS indisponible, on continue avec le code en console:",
            emailErr,
          );
        }

        navigate("/otp", {
          state: { email, otpCode },
        });

        return { success: true };
      } else {
        throw new Error("Réponse inattendue du serveur");
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Erreur lors de l'inscription";
      setError(errorMsg);
      console.error("❌ Erreur handleSubmit:", err);
      console.error("❌ Détails:", err.response?.data);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, [state, navigate]);

  // Valeurs exposées au contexte
  const value = {
    state,
    etape,
    loading,
    error,
    options,
    handleChange,
    handleArrayChange,
    nextStep,
    prevStep,
    resetForm,
    fetchOptions,
    fetchMatieres,
    handleSubmit,
    setError,
  };

  return (
    <RegisterContext.Provider value={value}>
      {children}
    </RegisterContext.Provider>
  );
}
