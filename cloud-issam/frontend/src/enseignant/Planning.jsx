import React, { useState, useEffect,useContext } from "react";
import { CalendarDays, Clock, MapPin, Users, FileDown } from "lucide-react";
import axiosInstance from "../utils/intercepteur";

import { exportPlanningToPDF } from "../utils/pdfExport";
import { TeacherContext } from "../CONTEXT/enseignant context/TeacherContext";
const colors = { yellow: "#FDB913", blue: "#1E40AF" };

const JOURS = [
  { key: "LUN", label: "Lundi" },
  { key: "MAR", label: "Mardi" },
  { key: "MER", label: "Mercredi" },
  { key: "JEU", label: "Jeudi" },
  { key: "VEN", label: "Vendredi" },
  { key: "SAM", label: "Samedi" },
];

function Planning() {
  const [creneaux, setCreneaux] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state } = useContext(TeacherContext);

  useEffect(() => {
    const fetchPlanning = async () => {
      try {
        const annee = localStorage.getItem("annee_academique") || "2024-2025";
        const res = await axiosInstance.get("/enseignant/planning/", {
          params: { annee_academique: annee },
        });
        setCreneaux(res.data.creneaux || []);
      } catch (err) {
        console.error("Erreur planning:", err.response?.data);
      } finally {
        setLoading(false);
      }
    };
    fetchPlanning();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto" />
      </div>
    );
  }

  const handleExport = () => {
    exportPlanningToPDF({
      creneaux,
      enseignantNom: `${state.teacher?.prenom || ""} ${state.teacher?.nom || ""}`, // à remplacer par la vraie source (TeacherContext.state.teacher)
      annee: localStorage.getItem("annee_academique") || "2025-2026",
    });
  };

  if (creneaux.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <CalendarDays className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p className="text-gray-600">
          Aucun créneau ne vous est encore assigné.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b">
        <h2
          className="text-xl font-bold flex items-center gap-2"
          style={{ color: colors.blue }}
        >
          <CalendarDays className="w-6 h-6" />
          Mon planning
        </h2>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium"
          style={{
            background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
          }}
        >
          <FileDown className="w-4 h-4" />
          Exporter PDF
        </button>
      </div>

      <div className="p-6 space-y-4">
        {JOURS.map((jour) => {
          const creneauxJour = creneaux
            .filter((c) => c.jour === jour.key)
            .sort((a, b) => a.heure_debut.localeCompare(b.heure_debut));

          if (!creneauxJour.length) return null;

          return (
            <div key={jour.key} className="border rounded-xl overflow-hidden">
              <div
                className="px-4 py-2 text-white font-semibold text-sm"
                style={{
                  background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
                }}
              >
                {jour.label}
              </div>
              <div className="divide-y">
                {creneauxJour.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between px-4 py-3"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm font-medium text-gray-700 w-28 flex-shrink-0">
                        <Clock
                          className="w-4 h-4"
                          style={{ color: colors.blue }}
                        />
                        {c.heure_debut.slice(0, 5)}–{c.heure_fin.slice(0, 5)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {c.matiere_nom}
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {c.niveau_nom} · {c.filiere_nom} ·{" "}
                            {c.specialite_nom}
                          </span>
                          {c.salle && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {c.salle}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Planning;
