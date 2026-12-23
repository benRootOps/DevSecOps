import React, { useEffect, useState } from "react";
import { Users } from "lucide-react";
import EnseignantFilters from "./EnseignantFilters";
import { useAdmin } from "../../hooks/useAdmin";
import EnseignantCard from "./EnseignantCard";
import Loader from "../shared/Loader";
import EmptyState from "../shared/EmptyState";
import PeriodeSaisieModal from "./PeriodeSaisiModal";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EnseignantsList() {
  const { state, fetchEnseignants, validateEnseignant } = useAdmin();
  const [refreshKey, setRefreshKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => {
    fetchEnseignants();
  }, [fetchEnseignants, refreshKey]);

  const handleValidate = async (id, approved, reason) => {
    const result = await validateEnseignant(id, approved, reason);

    if (result.success) {
      toast.success(
        approved
          ? "✅ Enseignant approuvé avec succès !"
          : "❌ Demande rejetée",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        },
      );
      setRefreshKey((prev) => prev + 1); // Rafraîchir la liste
      return true;
    } else {
      toast.error(`Erreur: ${result.error}`, {
        position: "top-right",
        autoClose: 5000,
      });
      return false;
    }
  };

  if (state.enseignants.loading) {
    return <Loader text="Chargement des enseignants..." />;
  }

  if (state.enseignants.error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400 mb-4">
          {state.enseignants.error}
        </p>
        <button
          onClick={() => setRefreshKey((prev) => prev + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Réessayer
        </button>
      </div>
    );
  }

  const filteredEnseignants = state.enseignants.filtered;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <button onClick={() => setModalOpen(true)}> Gérer les periode</button>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Gestion des enseignants
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {state.enseignants.stats.total} enseignant
            {state.enseignants.stats.total > 1 ? "s" : ""} au total
            {state.enseignants.stats.pending > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-full text-sm font-medium">
                {state.enseignants.stats.pending} en attente
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
          <p className="text-yellow-100 text-sm mb-1">En attente</p>
          <p className="text-3xl font-bold">
            {state.enseignants.stats.pending}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <p className="text-green-100 text-sm mb-1">Actifs</p>
          <p className="text-3xl font-bold">{state.enseignants.stats.active}</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
          <p className="text-red-100 text-sm mb-1">Rejetés</p>
          <p className="text-3xl font-bold">
            {state.enseignants.stats.rejected}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <EnseignantFilters />

      {/* Liste des enseignants */}
      {filteredEnseignants.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Aucun enseignant trouvé"
          description="Il n'y a aucun enseignant correspondant à vos critères de recherche."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEnseignants.map((enseignant) => (
            <EnseignantCard
              key={enseignant.id}
              enseignant={enseignant}
              onValidate={handleValidate}
            />
          ))}
        </div>
      )}
      <PeriodeSaisieModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        annee="2024-2026"
      />
      {/* Toast notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}
