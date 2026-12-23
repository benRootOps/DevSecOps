import React, { useContext } from "react";
import { TeacherContext } from "../CONTEXT/enseignant context/TeacherContext";
import { ChevronDown, Filter } from "lucide-react";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

export default function NotesFilters() {
  const {
    state,
    options,
    loading,
    setNiveau,
    setFiliere,
    setSpecialite,
    setMatiere,
  } = useContext(TeacherContext);

  console.log("option ", options);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5" style={{ color: colors.blue }} />
        <h2 className="text-lg font-bold" style={{ color: colors.blue }}>
          Sélectionner la classe et la matière
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Niveau */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Niveau <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={state.selectedNiveau}
              onChange={(e) => setNiveau(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-2 pr-10 border-2 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              style={{
                borderColor: state.selectedNiveau ? colors.blue : "#E5E7EB",
              }}
            >
              <option value="">Choisir un niveau</option>
              {options.niveaux.map((niveau) => (
                <option key={niveau.id} value={niveau.nom}>
                  {niveau.nom}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Filière */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Filière <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={state.selectedFiliere}
              onChange={(e) => setFiliere(e.target.value)}
              disabled={!state.selectedNiveau || loading}
              className="w-full px-4 py-2 pr-10 border-2 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              style={{
                borderColor: state.selectedFiliere ? colors.blue : "#E5E7EB",
              }}
            >
              <option value="">Choisir une filière</option>
              {options.filieres.map((filiere) => (
                <option key={filiere.id} value={filiere.nom}>
                  {filiere.nom}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Spécialité */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Spécialité <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={state.selectedSpecialite}
              onChange={(e) => setSpecialite(e.target.value)}
              disabled={!state.selectedFiliere || loading}
              className="w-full px-4 py-2 pr-10 border-2 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              style={{
                borderColor: state.selectedSpecialite ? colors.blue : "#E5E7EB",
              }}
            >
              <option value="">Choisir une spécialité</option>
              {options.specialites.map((specialite) => (
                <option key={specialite.id} value={specialite.nom}>
                  {specialite.nom}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Matière */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Matière <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={state.selectedMatiere}
              onChange={(e) => setMatiere(e.target.value)}
              disabled={!state.selectedSpecialite || loading}
              className="w-full px-4 py-2 pr-10 border-2 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              style={{
                borderColor: state.selectedMatiere ? colors.blue : "#E5E7EB",
              }}
            >
              <option value="">Choisir une matière</option>
              {options.matieres.map((matiere) => (
                <option key={matiere.id} value={matiere.id}>
                  {matiere.nom}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Résumé de la sélection */}
      {state.selectedNiveau &&
        state.selectedFiliere &&
        state.selectedSpecialite &&
        state.selectedMatiere && (
          <div
            className="mt-4 p-4 rounded-lg border-l-4"
            style={{
              backgroundColor: "#EFF6FF",
              borderColor: colors.blue,
            }}
          >
            <p
              className="text-sm font-semibold mb-1"
              style={{ color: colors.blue }}
            >
              Sélection actuelle :
            </p>
            <p className="text-sm text-gray-700">
              <strong>{state.selectedNiveau}</strong> -
              <strong> {state.selectedFiliere}</strong> -
              <strong> {state.selectedSpecialite}</strong> -
              <strong> {state.selectedMatiere}</strong>
            </p>
          </div>
        )}
    </div>
  );
}
