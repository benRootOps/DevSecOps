import React, { useContext, useState, useMemo, useEffect } from "react";
import { TeacherContext } from "../CONTEXT/enseignant context/TeacherContext";
import {
  Save,
  Users,
  Search,
  CheckCircle2,
  AlertCircle,
  FileDown,
  Lock,
} from "lucide-react";
import axiosInstance from "../utils/intercepteur";
import { exportNotesToPDF } from "../utils/pdfExport";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Libellés des sections
const SECTION_LABELS = {
  CC1: "CC Semestre 1",
  SN1: "SN Semestre 1",
  CC2: "CC Semestre 2",
  SN2: "SN Semestre 2",
};

// Badge coloré indiquant si une section est ouverte ou grisée
function SectionBadge({ label, isOpen }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
        isOpen ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-400"
      }`}
    >
      {!isOpen && <Lock className="w-3 h-3" />}
      {label}
    </span>
  );
}

export default function StudentsNotesTable() {
  const { state, loading, updateNote, saveNotes, resetNotes } =
    useContext(TeacherContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  // Sections actuellement ouvertes (vient du backend)
  const [sectionsOuvertes, setSectionsOuvertes] = useState([]);
  const [loadingSections, setLoadingSections] = useState(true);

  // Récupère les sections ouvertes au montage et toutes les 60 secondes
  useEffect(() => {
    const fetchSections = async () => {
      try {
        //const token = localStorage.getItem("token");
        const annee = localStorage.getItem("annee_academique") || "2024-2025";
        const res = await axiosInstance.get(
          `/periodes/sections-ouvertes/?annee=${annee}`,
          {
            params: { _t: Date.now() }, // cache-busting supplémentaire
          },
        );
        setSectionsOuvertes(res.data.sections_ouvertes || []);
      } catch {
        // En cas d'erreur réseau, on ne bloque rien — tout reste grisé
        setSectionsOuvertes([]);
      } finally {
        setLoadingSections(false);
      }
    };

    fetchSections();
    const interval = setInterval(fetchSections, 60_000);
    return () => clearInterval(interval);
  }, []);

  // Helpers de lisibilité
  const isOpen = (section) => sectionsOuvertes.includes(section);

  // Filtrer les étudiants selon la recherche
  const filteredStudents = useMemo(() => {
    if (!searchTerm) return state.students;
    return state.students.filter(
      (s) =>
        s.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.prenom.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [state.students, searchTerm]);

  // Statistiques dynamiques sur les 4 colonnes
  const stats = useMemo(() => {
    const calc = (key) => {
      let total = 0,
        count = 0;
      Object.values(state.notes).forEach((note) => {
        const val = note[key];
        if (val !== "" && val !== undefined && !isNaN(val)) {
          total += parseFloat(val);
          count++;
        }
      });
      return { moyenne: count > 0 ? (total / count).toFixed(2) : "-", count };
    };
    return {
      cc1: calc("cc1"),
      sn1: calc("sn1"),
      cc2: calc("cc2"),
      sn2: calc("sn2"),
      totalStudents: state.students.length,
    };
  }, [state.notes, state.students]);

  //exort de note pdf
  const handleExportPDF = () => {
    exportNotesToPDF({
      students: filteredStudents,
      notes: state.notes,
      matiereNom: state.selectedMatiere?.nom || "Matière",
      niveau: state.selectedNiveau,
      filiere: state.selectedFiliere,
      specialite: state.selectedSpecialite,
      enseignantNom: `${state.teacher?.prenom || ""} ${state.teacher?.nom || ""}`,
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage(null);
    const result = await saveNotes();
    setSaveMessage({
      type: result.success ? "success" : "error",
      text: result.message,
    });
    setIsSaving(false);
    setTimeout(() => setSaveMessage(null), 5000);
  };

  const handleReset = () => {
    if (window.confirm("Réinitialiser toutes les notes non enregistrées ?")) {
      resetNotes();
    }
  };

  // ── Rendu conditionnel ───────────────────────────────────────────────────
  if (!state.selectedMatiere) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">
          Veuillez sélectionner un niveau, une filière, une spécialité et une
          matière pour afficher les étudiants.
        </p>
      </div>
    );
  }

  if (loading || loadingSections) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (state.students.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">
          Aucun étudiant trouvé pour cette sélection.
        </p>
      </div>
    );
  }

  // ── Styles des colonnes ──────────────────────────────────────────────────
  const inputClass = (section) =>
    `w-20 px-3 py-2 border-2 rounded-lg text-center focus:outline-none transition-colors ${
      isOpen(section)
        ? "focus:border-blue-500 bg-white"
        : "bg-gray-100 cursor-not-allowed text-gray-400 border-gray-200"
    }`;

  const thClass = (section) =>
    `px-4 py-4 text-center text-sm font-semibold transition-colors ${
      isOpen(section) ? "" : "text-gray-300"
    }`;

  // ── JSX principal ────────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-lg shadow-md">
      {/* En-tête */}
      <div className="p-6 border-b">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2
              className="text-xl font-bold mb-1"
              style={{ color: colors.blue }}
            >
              Liste des étudiants
            </h2>
            <p className="text-sm text-gray-600">
              {state.students.length} étudiant
              {state.students.length > 1 ? "s" : ""}
            </p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un étudiant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Indicateurs de sections ouvertes */}
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(SECTION_LABELS).map(([key, label]) => (
            <SectionBadge key={key} label={label} isOpen={isOpen(key)} />
          ))}
        </div>

        {/* Statistiques */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { key: "cc1", label: "Moy. CC1", color: colors.blue },
            { key: "sn1", label: "Moy. SN1", color: colors.yellow },
            { key: "cc2", label: "Moy. CC2", color: colors.blue },
            { key: "sn2", label: "Moy. SN2", color: colors.yellow },
          ].map(({ key, label, color }) => (
            <div
              key={key}
              className={`p-3 rounded-lg ${isOpen(key.toUpperCase()) ? "" : "opacity-40"}`}
              style={{ backgroundColor: colors.gray }}
            >
              <p className="text-xs text-gray-600 mb-1">{label}</p>
              <p className="text-xl font-bold" style={{ color }}>
                {stats[key].moyenne}
                <span className="text-xs font-normal text-gray-500"> / 20</span>
              </p>
              <p className="text-xs text-gray-500">
                {stats[key].count}/{stats.totalStudents} remplies
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Message de sauvegarde */}
      {saveMessage && (
        <div
          className={`mx-6 mt-4 p-4 rounded-lg flex items-center gap-3 ${
            saveMessage.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {saveMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <p className="font-medium">{saveMessage.text}</p>
        </div>
      )}

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead
            className="bg-gray-50 border-b-2"
            style={{ borderColor: colors.blue }}
          >
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                #
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Étudiant
              </th>

              {/* CC1 */}
              <th
                className={thClass("CC1")}
                style={isOpen("CC1") ? { color: colors.blue } : {}}
              >
                CC1
                <br />
                <span className="text-xs font-normal text-gray-400">
                  Semestre 1
                </span>
              </th>

              {/* SN1 */}
              <th
                className={thClass("SN1")}
                style={isOpen("SN1") ? { color: colors.yellow } : {}}
              >
                SN1
                <br />
                <span className="text-xs font-normal text-gray-400">
                  Semestre 1
                </span>
              </th>

              {/* CC2 */}
              <th
                className={thClass("CC2")}
                style={isOpen("CC2") ? { color: colors.blue } : {}}
              >
                CC2
                <br />
                <span className="text-xs font-normal text-gray-400">
                  Semestre 2
                </span>
              </th>

              {/* SN2 */}
              <th
                className={thClass("SN2")}
                style={isOpen("SN2") ? { color: colors.yellow } : {}}
              >
                SN2
                <br />
                <span className="text-xs font-normal text-gray-400">
                  Semestre 2
                </span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {filteredStudents.map((student, index) => {
              const note = state.notes[student.id] || {};
              return (
                <tr
                  key={student.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {index + 1}
                  </td>

                  {/* Identité */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
                        }}
                      >
                        {student.prenom[0]}
                        {student.nom[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {student.prenom} {student.nom}
                        </p>
                        <p className="text-xs text-gray-500">
                          Matricule : {student.matricule}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* CC1 */}
                  <td className="px-4 py-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.5"
                      value={note.cc1 ?? ""}
                      onChange={(e) =>
                        updateNote(student.id, "cc1", e.target.value)
                      }
                      disabled={!isOpen("CC1")}
                      placeholder="--"
                      className={inputClass("CC1")}
                      style={isOpen("CC1") ? { borderColor: colors.blue } : {}}
                    />
                  </td>

                  {/* SN1 */}
                  <td className="px-4 py-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.5"
                      value={note.sn1 ?? ""}
                      onChange={(e) =>
                        updateNote(student.id, "sn1", e.target.value)
                      }
                      disabled={!isOpen("SN1")}
                      placeholder="--"
                      className={inputClass("SN1")}
                      style={
                        isOpen("SN1") ? { borderColor: colors.yellow } : {}
                      }
                    />
                  </td>

                  {/* CC2 */}
                  <td className="px-4 py-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.5"
                      value={note.cc2 ?? ""}
                      onChange={(e) =>
                        updateNote(student.id, "cc2", e.target.value)
                      }
                      disabled={!isOpen("CC2")}
                      placeholder="--"
                      className={inputClass("CC2")}
                      style={isOpen("CC2") ? { borderColor: colors.blue } : {}}
                    />
                  </td>

                  {/* SN2 */}
                  <td className="px-4 py-4 text-center">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.5"
                      value={note.sn2 ?? ""}
                      onChange={(e) =>
                        updateNote(student.id, "sn2", e.target.value)
                      }
                      disabled={!isOpen("SN2")}
                      placeholder="--"
                      className={inputClass("SN2")}
                      style={
                        isOpen("SN2") ? { borderColor: colors.yellow } : {}
                      }
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Actions */}
      <div className="p-6 border-t bg-gray-50 flex justify-between items-center">
        <button
          onClick={handleReset}
          className="px-6 py-2 rounded-lg font-medium border-2 hover:bg-gray-100 transition-colors"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          Réinitialiser
        </button>

        <button
          onClick={handleSave}
          disabled={
            isSaving ||
            Object.keys(state.notes).length === 0 ||
            sectionsOuvertes.length === 0
          }
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center gap-2"
          style={{
            background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
          }}
        >
          {isSaving ? (
            <>
              <span className="animate-spin">⏳</span>
              Enregistrement...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Enregistrer les notes
            </>
          )}
        </button>
        <button
          onClick={handleExportPDF}
          className="px-6 py-3 rounded-lg font-medium border-2 hover:bg-gray-50 transition-colors flex items-center gap-2"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          <FileDown className="w-5 h-5" />
          Exporter PDF
        </button>
      </div>
    </div>
  );
}
