import React, { useEffect, useState } from "react";
import { Shield } from "lucide-react";
import {useAdmin} from "../../hooks/useAdmin";
import AdminCard from "./AdminCard";
import SearchBar from "../shared/SearchBar";
import Loader from "../shared/Loader";
import EmptyState from "../shared/EmptyState";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminsList() {
  const { state, fetchAdministrateurs, approveAdministrateur, setFilters } =
    useAdmin();
  const [refreshKey, setRefreshKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAdministrateurs();
  }, [fetchAdministrateurs, refreshKey]);

  const handleApprove = async (id, approved, reason) => {
    const result = await approveAdministrateur(id, approved, reason);

    if (result.success) {
      toast.success(
        approved
          ? "✅ Administrateur approuvé avec succès !"
          : "❌ Demande rejetée",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
      setRefreshKey((prev) => prev + 1);
      return true;
    } else {
      toast.error(`Erreur: ${result.error}`, {
        position: "top-right",
        autoClose: 5000,
      });
      return false;
    }
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setFilters({ searchQuery: value }, "administrateurs");
  };

  if (state.administrateurs.loading) {
    return <Loader text="Chargement des administrateurs..." />;
  }

  if (state.administrateurs.error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400 mb-4">
          {state.administrateurs.error}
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

  const filteredAdmins = state.administrateurs.filtered;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Gestion des administrateurs
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {state.administrateurs.stats.total} administrateur
            {state.administrateurs.stats.total > 1 ? "s" : ""} au total
            {state.administrateurs.stats.pending > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-full text-sm font-medium">
                {state.administrateurs.stats.pending} en attente
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
          <p className="text-yellow-100 text-sm mb-1">En attente</p>
          <p className="text-3xl font-bold">
            {state.administrateurs.stats.pending}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <p className="text-purple-100 text-sm mb-1">Approuvés</p>
          <p className="text-3xl font-bold">
            {state.administrateurs.stats.approved}
          </p>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700">
        <SearchBar
          value={searchQuery}
          onChange={handleSearch}
          onClear={() => handleSearch("")}
          placeholder="Rechercher par nom, prénom ou email..."
        />
      </div>

      {/* Liste des administrateurs */}
      {filteredAdmins.length === 0 ? (
        <EmptyState
          icon={Shield}
          title="Aucun administrateur trouvé"
          description="Il n'y a aucun administrateur correspondant à vos critères de recherche."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAdmins.map((admin) => (
            <AdminCard key={admin.id} admin={admin} onApprove={handleApprove} />
          ))}
        </div>
      )}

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
