import React, { useState, useEffect, useContext } from "react";
import { TeacherContext } from "../CONTEXT/enseignant context/TeacherContext";
import axiosInstance from "../utils/intercepteur";
import { CheckCircle2, XCircle, Award, Users } from "lucide-react";

const colors = { yellow: "#FDB913", blue: "#1E40AF", gray: "#F3F4F6" };

function SemestreBloc({ label, data }) {
  return (
    <div className="p-3 rounded-lg bg-gray-50 border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-600">{label}</span>
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
            data.admis
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {data.admis ? (
            <CheckCircle2 className="w-3 h-3" />
          ) : (
            <XCircle className="w-3 h-3" />
          )}
          {data.admis ? "Admis" : "Échoué"}
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-1">
        {data.credits_valides} / {data.credits_requis} crédits validés
      </p>
      <div className="space-y-1">
        {data.matieres.map((m) => (
          <div key={m.matiere_id} className="flex justify-between text-xs">
            <span className={m.valide ? "text-gray-700" : "text-gray-400"}>
              {m.matiere_nom} ({m.credits} cr.)
            </span>
            <span
              className={
                m.valide ? "text-green-600 font-medium" : "text-red-500"
              }
            >
              {m.moyenne !== null ? m.moyenne.toFixed(2) : "—"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Resultats() {
  const { state } = useContext(TeacherContext);
  const [resultats, setResultats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (
      !state.selectedNiveau ||
      !state.selectedFiliere ||
      !state.selectedSpecialite
    )
      return;

    const fetchResultats = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axiosInstance.get("/enseignant/resultats/", {
          params: {
            niveau: state.selectedNiveau,
            filiere: state.selectedFiliere,
            specialite: state.selectedSpecialite,
          },
        });
        setResultats(res.data.resultats || []);
      } catch (err) {
        console.error("Erreur résultats:", err.response?.data);
        setError("Erreur lors du chargement des résultats.");
      } finally {
        setLoading(false);
      }
    };

    fetchResultats();
  }, [state.selectedNiveau, state.selectedFiliere, state.selectedSpecialite]);

  if (
    !state.selectedNiveau ||
    !state.selectedFiliere ||
    !state.selectedSpecialite
  ) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <Award className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p className="text-gray-600">
          Sélectionnez un niveau, une filière et une spécialité dans l'onglet
          "Ajouter des notes" pour voir les résultats.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center text-red-600">
        {error}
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
          <Award className="w-6 h-6" />
          Résultats — Admis / Échoué
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          <Users className="w-4 h-4 inline mr-1" />
          {resultats.length} étudiant{resultats.length > 1 ? "s" : ""} —
          validation à 10/20 par matière, 30 crédits requis par semestre
        </p>
      </div>

      <div className="divide-y">
        {resultats.map((r) => (
          <div key={r.etudiant_id} className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                style={{
                  background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
                }}
              >
                {r.prenom[0]}
                {r.nom[0]}
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {r.prenom} {r.nom}
                </p>
                <p className="text-xs text-gray-500">
                  Matricule : {r.matricule}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <SemestreBloc label="Semestre 1" data={r.s1} />
              <SemestreBloc label="Semestre 2" data={r.s2} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
