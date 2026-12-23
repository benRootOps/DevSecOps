import React, { useContext, useState } from "react";
import { RegisterContext } from "../../../CONTEXT/context inscription/registerContext";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  brown: "#78350F",
  gray: "#F3F4F6",
};

function MatiereSelection() {
  const { state, handleArrayChange, prevStep, options, handleSubmit, loading } =
    useContext(RegisterContext);

  const [searchMatiere, setSearchMatiere] = useState("");
  const [customMatiere, setCustomMatiere] = useState("");

  // Filtrage des matières
  const filteredMatieres = options.matieres.filter((m) =>
    m.toLowerCase().includes(searchMatiere.toLowerCase())
  );
  console.log("matiere ", filteredMatieres);
  // Toggle matière
  const toggleMatiere = (matiere) => {
    const current = state.matieres;
    if (current.includes(matiere)) {
      handleArrayChange(
        "matieres",
        current.filter((m) => m !== matiere)
      );
    } else {
      handleArrayChange("matieres", [...current, matiere]);
    }
  };

  // Ajouter une matière personnalisée
  const addCustomMatiere = () => {
    if (
      customMatiere.trim() &&
      !state.matieres.includes(customMatiere.trim())
    ) {
      handleArrayChange("matieres", [...state.matieres, customMatiere.trim()]);
      setCustomMatiere("");
      setSearchMatiere("");
    }
  };

  // Gérer la touche Entrée
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomMatiere();
    }
  };

  // Soumettre l'inscription
  const handleFinalSubmit = async (e) => {
    e.preventDefault();

    if (state.matieres.length === 0) {
      alert("Veuillez sélectionner au moins une matière");
      return;
    }

    // Confirmation avant soumission
    const confirmation = window.confirm(
      `Confirmer votre inscription avec:\n\n` +
        `- Niveau: ${state.niveau}\n` +
        `- Filière: ${state.filiere}\n` +
        `- Spécialités: ${state.specialites.join(", ")}\n` +
        `- Matières: ${state.matieres.length} matière(s)\n\n` +
        `Voulez-vous continuer ?`
    );

    if (confirmation) {
      const result = await handleSubmit();
      if (result.success) {
        setOtpData({
          email: result.email,
          code: result.otpCode,
        });
        setShowOTP(true);
      }
    }
  };

  return (
    <div className="space-y-6">
      <>
        <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
          Sélection des Matières
        </h2>

        {/* Récapitulatif des choix précédents */}
        <div
          className="p-4 rounded-lg mb-4 border-l-4"
          style={{
            backgroundColor: colors.gray,
            borderLeftColor: colors.yellow,
          }}
        >
          <h3 className="font-semibold mb-2" style={{ color: colors.blue }}>
            📋 Récapitulatif
          </h3>
          <div className="space-y-1 text-sm">
            <p>
              <strong>Niveau:</strong> {state.niveau}
            </p>
            <p>
              <strong>Filière:</strong> {state.filiere}
            </p>
            <p>
              <strong>Spécialités:</strong> {state.specialites.join(", ")}
            </p>
          </div>
        </div>

        {/* Section des matières */}
        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: colors.brown }}
          >
            Matières enseignées <span className="text-red-500">*</span>{" "}
            (plusieurs choix possibles)
          </label>
          <p className="text-sm text-gray-600 mb-3">
            Les matières ci-dessous sont filtrées selon votre niveau, filière et
            spécialités
          </p>

          <input
            type="text"
            placeholder="🔍 Rechercher une matière..."
            value={searchMatiere}
            onChange={(e) => setSearchMatiere(e.target.value)}
            className="w-full px-4 py-2 border-2 rounded-lg mb-3 focus:outline-none focus:border-yellow-500"
            disabled={loading}
          />

          {/* Liste des matières */}
          <div className="space-y-2 mb-3 max-h-80 overflow-y-auto border rounded-lg p-2">
            {filteredMatieres.length > 0 ? (
              filteredMatieres.map((matiere) => (
                <label
                  key={matiere}
                  className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
                    state.matieres.includes(matiere)
                      ? "shadow-md"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                  style={{
                    backgroundColor: state.matieres.includes(matiere)
                      ? colors.gray
                      : undefined,
                    borderLeft: state.matieres.includes(matiere)
                      ? `4px solid ${colors.yellow}`
                      : undefined,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={state.matieres.includes(matiere)}
                    onChange={() => toggleMatiere(matiere)}
                    disabled={loading}
                    className="mr-3 w-5 h-5 cursor-pointer"
                    style={{ accentColor: colors.blue }}
                  />
                  <span className="font-medium">{matiere}</span>
                </label>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Aucune matière trouvée</p>
                <p className="text-sm mt-2">
                  Vous pouvez en ajouter une manuellement ci-dessous
                </p>
              </div>
            )}
          </div>

          {/* Ajout matière personnalisée */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ajouter une matière personnalisée..."
              value={customMatiere}
              onChange={(e) => setCustomMatiere(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
              disabled={loading}
            />
            <button
              type="button"
              onClick={addCustomMatiere}
              disabled={loading || !customMatiere.trim()}
              className="px-4 py-2 rounded-lg text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: colors.blue }}
            >
              + Ajouter
            </button>
          </div>

          {/* Affichage des matières sélectionnées */}
          {state.matieres.length > 0 && (
            <div className="mt-4">
              <p
                className="text-sm font-medium mb-2"
                style={{ color: colors.brown }}
              >
                ✓ Matières sélectionnées ({state.matieres.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {state.matieres.map((matiere) => (
                  <span
                    key={matiere}
                    className="px-3 py-1 rounded-full text-sm font-medium text-white flex items-center gap-2"
                    style={{ backgroundColor: colors.blue }}
                  >
                    {matiere}
                    <button
                      type="button"
                      onClick={() => toggleMatiere(matiere)}
                      disabled={loading}
                      className="hover:bg-white hover:text-blue-900 rounded-full w-5 h-5 flex items-center justify-center transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Message d'information */}
        {state.matieres.length === 0 && (
          <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 text-sm rounded">
            ⚠️ Veuillez sélectionner au moins une matière avant de continuer
          </div>
        )}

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
            onClick={handleFinalSubmit}
            disabled={loading || state.matieres.length === 0}
            className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            style={{ backgroundColor: colors.yellow }}
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span>
                Inscription en cours...
              </>
            ) : (
              <>✓ Terminer l'inscription</>
            )}
          </button>
        </div>

        {/* Info de sécurité */}
        <p className="text-xs text-gray-500 text-center mt-4">
          🔒 Vos données sont sécurisées et traitées conformément à notre
          politique de confidentialité
        </p>
      </>
    </div>
  );
}

export default MatiereSelection;
