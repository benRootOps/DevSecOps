import React, { useContext, useState, useEffect } from "react";
import { RegisterContext } from "../../../CONTEXT/context inscription/registerContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  lightBlue: "#3B82F6",
  brown: "#78350F",
  gray: "#F3F4F6",
};

function AcademicInfo() {
  const {
    state,
    handleChange,
    handleArrayChange,
    nextStep,
    prevStep,
    options,
    fetchOptions,
    fetchMatieres,
    loading,
  } = useContext(RegisterContext);

  const [searchNiveau, setSearchNiveau] = useState("");
  const [searchFiliere, setSearchFiliere] = useState("");
  const [searchSpec, setSearchSpec] = useState("");
  const [customFiliere, setCustomFiliere] = useState("");
  const [customSpec, setCustomSpec] = useState("");

  // Charger les options au montage du composant
  useEffect(() => {
    if (options.niveaux.length === 0) {
      fetchOptions();
    }
  }, [fetchOptions, options.niveaux.length]);

  // Réinitialiser les spécialités quand la filière change
  useEffect(() => {
    if (state.filiere) {
      handleArrayChange("specialites", []);
    }
  }, [state.filiere]);

  // 🔥 DEBUG : Afficher les données
  useEffect(() => {
    console.log("🔍 Filière sélectionnée:", state.filiere);
    console.log("📋 Toutes les spécialités:", options.specialites);

    if (options.specialites.length > 0) {
      console.log("📌 Exemple de spécialité:", options.specialites[0]);
    }
  }, [state.filiere, options.specialites]);

  // Filtrage des niveaux
  const filteredNiveaux = options.niveaux.filter((n) =>
    n.toLowerCase().includes(searchNiveau.toLowerCase())
  );

  // Filtrage des filières
  const filteredFilieres = options.filieres.filter((f) =>
    f.toLowerCase().includes(searchFiliere.toLowerCase())
  );

  //Filtrage des spécialités par filière
  const filteredSpecs = React.useMemo(() => {
    if (!state.filiere) {
      console.log("⚠️ Aucune filière sélectionnée");
      return [];
    }

    const filtered = options.specialites
      .filter((spec) => {
        // Vérifier que spec a bien la propriété filiere_nom
        if (!spec.filiere_nom) {
          console.log("⚠️ Spécialité sans filiere_nom:", spec);
          return false;
        }

        // Comparer avec la filière sélectionnée
        const match = spec.filiere_nom === state.filiere;

        if (match) {
          console.log(
            "✅ Match trouvé:",
            spec.nom,
            "pour filière:",
            state.filiere
          );
        }

        return match;
      })
      .filter((spec) =>
        // Filtrer aussi par la recherche
        spec.nom.toLowerCase().includes(searchSpec.toLowerCase())
      );

    console.log("🎯 Spécialités filtrées pour", state.filiere, ":", filtered);
    return filtered;
  }, [state.filiere, options.specialites, searchSpec]);

  // Toggle spécialité
  const toggleSpec = (specNom) => {
    const current = state.specialites;
    if (current.includes(specNom)) {
      handleArrayChange(
        "specialites",
        current.filter((s) => s !== specNom)
      );
    } else {
      handleArrayChange("specialites", [...current, specNom]);
    }
  };

  // Ajouter une filière personnalisée
  const addCustomFiliere = () => {
    if (customFiliere.trim()) {
      handleChange({
        target: { name: "filiere", value: customFiliere.trim() },
      });
      setCustomFiliere("");
      setSearchFiliere("");
    }
  };

  // Ajouter une spécialité personnalisée
  const addCustomSpec = () => {
    if (customSpec.trim() && !state.specialites.includes(customSpec.trim())) {
      handleArrayChange("specialites", [
        ...state.specialites,
        customSpec.trim(),
      ]);
      setCustomSpec("");
      setSearchSpec("");
    }
  };

  // Gérer la touche Entrée
  const handleKeyPress = (e, callback) => {
    if (e.key === "Enter") {
      e.preventDefault();
      callback();
    }
  };

  // Validation et passage à l'étape suivante
  const handleNext = async (e) => {
    e.preventDefault();

    if (!state.niveau) {
      toast.error("Veuillez sélectionner un niveau");
      return;
    }
    if (!state.filiere) {
      toast.error("Veuillez sélectionner ou ajouter une filière");
      return;
    }
    if (state.specialites.length === 0) {
      toast.error("Veuillez sélectionner au moins une spécialité");
      return;
    }
    console.log("État avant envoi:");
    console.log("Niveau:", state.niveau);
    console.log("Filière:", state.filiere);
    console.log("Spécialités:", state.specialites);
    console.log("Type de specialites:", Array.isArray(state.specialites));
    console.log("Nombre de spécialités:", state.specialites.length);

    const success = await fetchMatieres();
    if (success) {
      nextStep();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
        Informations Académiques
      </h2>

      {/* Niveau */}
      <div>
        <label
          className="block text-sm font-medium mb-2"
          style={{ color: colors.brown }}
        >
          Niveau <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="🔍 Rechercher un niveau..."
          value={searchNiveau}
          onChange={(e) => setSearchNiveau(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
          disabled={loading}
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {filteredNiveaux.length > 0 ? (
            filteredNiveaux.map((niveau) => (
              <button
                key={niveau}
                type="button"
                onClick={() =>
                  handleChange({ target: { name: "niveau", value: niveau } })
                }
                disabled={loading}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  state.niveau === niveau
                    ? "text-white shadow-lg"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                style={{
                  backgroundColor:
                    state.niveau === niveau ? colors.blue : undefined,
                }}
              >
                {niveau}
              </button>
            ))
          ) : (
            <p className="col-span-full text-gray-500 text-sm">
              Aucun niveau trouvé
            </p>
          )}
        </div>
      </div>

      {/* Filière */}
      <div>
        <label
          className="block text-sm font-medium mb-2"
          style={{ color: colors.brown }}
        >
          Filière <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="🔍 Rechercher une filière..."
          value={searchFiliere}
          onChange={(e) => setSearchFiliere(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
          disabled={loading}
        />
        <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
          {filteredFilieres.length > 0 ? (
            filteredFilieres.map((filiere) => (
              <button
                key={filiere}
                type="button"
                onClick={() =>
                  handleChange({ target: { name: "filiere", value: filiere } })
                }
                disabled={loading}
                className={`w-full px-4 py-2 rounded-lg font-medium text-left transition-all ${
                  state.filiere === filiere
                    ? "text-white shadow-lg"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                style={{
                  backgroundColor:
                    state.filiere === filiere ? colors.yellow : undefined,
                }}
              >
                {filiere}
              </button>
            ))
          ) : (
            <p className="text-gray-500 text-sm">Aucune filière trouvée</p>
          )}
        </div>

        {/* Ajout filière personnalisée */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ajouter une filière personnalisée..."
            value={customFiliere}
            onChange={(e) => setCustomFiliere(e.target.value)}
            onKeyPress={(e) => handleKeyPress(e, addCustomFiliere)}
            className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            disabled={loading}
          />
          <button
            type="button"
            onClick={addCustomFiliere}
            disabled={loading || !customFiliere.trim()}
            className="px-4 py-2 rounded-lg text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: colors.blue }}
          >
            + Ajouter
          </button>
        </div>
        {state.filiere && (
          <p className="text-sm mt-2" style={{ color: colors.blue }}>
            ✓ Sélectionnée: <strong>{state.filiere}</strong>
          </p>
        )}
      </div>

      {/* Spécialités */}
      <div>
        <label
          className="block text-sm font-medium mb-2"
          style={{ color: colors.brown }}
        >
          Spécialités <span className="text-red-500">*</span> (plusieurs choix
          possibles)
        </label>

        {!state.filiere && (
          <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 text-sm rounded mb-3">
            ⚠️ Veuillez d'abord sélectionner une filière pour voir les
            spécialités disponibles
          </div>
        )}

        {state.filiere && filteredSpecs.length === 0 && (
          <div className="p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-800 text-sm rounded mb-3">
            ℹ️ Aucune spécialité trouvée pour la filière{" "}
            <strong>{state.filiere}</strong>. Vous pouvez en ajouter une
            manuellement ci-dessous.
          </div>
        )}

        {state.filiere && (
          <>
            <input
              type="text"
              placeholder="🔍 Rechercher une spécialité..."
              value={searchSpec}
              onChange={(e) => setSearchSpec(e.target.value)}
              className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
              disabled={loading}
            />

            <div className="space-y-2 mb-3 max-h-64 overflow-y-auto">
              {filteredSpecs.length > 0
                ? filteredSpecs.map((spec) => (
                    <label
                      key={spec.id}
                      className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
                        state.specialites.includes(spec.nom)
                          ? "shadow-md"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                      style={{
                        backgroundColor: state.specialites.includes(spec.nom)
                          ? colors.gray
                          : undefined,
                        borderLeft: state.specialites.includes(spec.nom)
                          ? `4px solid ${colors.yellow}`
                          : undefined,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={state.specialites.includes(spec.nom)}
                        onChange={() => toggleSpec(spec.nom)}
                        disabled={loading}
                        className="mr-3 w-5 h-5 cursor-pointer"
                        style={{ accentColor: colors.blue }}
                      />
                      <div>
                        <span className="font-medium">{spec.nom}</span>
                        <span className="text-xs text-gray-500 ml-2">
                          ({spec.filiere_nom})
                        </span>
                      </div>
                    </label>
                  ))
                : searchSpec && (
                    <p className="text-gray-500 text-sm">
                      Aucune spécialité trouvée pour "{searchSpec}"
                    </p>
                  )}
            </div>

            {/* Ajout spécialité personnalisée */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ajouter une spécialité personnalisée..."
                value={customSpec}
                onChange={(e) => setCustomSpec(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, addCustomSpec)}
                className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
                disabled={loading}
              />
              <button
                type="button"
                onClick={addCustomSpec}
                disabled={loading || !customSpec.trim()}
                className="px-4 py-2 rounded-lg text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: colors.blue }}
              >
                + Ajouter
              </button>
            </div>
          </>
        )}

        {/* Affichage des spécialités sélectionnées */}
        {state.specialites.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {state.specialites.map((spec) => (
              <span
                key={spec}
                className="px-3 py-1 rounded-full text-sm font-medium text-white flex items-center gap-2"
                style={{ backgroundColor: colors.blue }}
              >
                {spec}
                <button
                  type="button"
                  onClick={() => toggleSpec(spec)}
                  className="hover:bg-white hover:text-blue-900 rounded-full w-5 h-5 flex items-center justify-center transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Boutons de navigation */}
      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          disabled={loading}
          className="px-8 py-3 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          ← Précédent
        </button>
        <button
          type="button"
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
        theme="light"
      />
    </div>
  );
}

export default AcademicInfo;
