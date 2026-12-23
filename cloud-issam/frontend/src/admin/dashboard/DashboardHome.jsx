import React, { useEffect, useMemo } from "react";
import { Users, Shield, Clock, CheckCircle } from "lucide-react";
import StatCard from "./StatCard";
import ActivityFeed from "./ActivityFeed";
import { useAdmin } from "../../hooks/useAdmin";
import Loader from "../shared/Loader";

export default function DashboardHome() {
  const { state, fetchEnseignants, fetchAdministrateurs } = useAdmin();

  useEffect(() => {
    fetchEnseignants();
    fetchAdministrateurs();
  }, [fetchEnseignants, fetchAdministrateurs]);

  // Calculer les statistiques
  const stats = useMemo(
    () => ({
      totalEnseignants: state.enseignants.stats.total,
      enseignantsPending: state.enseignants.stats.pending,
      enseignantsActive: state.enseignants.stats.active,
      totalAdmins: state.administrateurs.stats.total,
      adminsPending: state.administrateurs.stats.pending,
      adminsApproved: state.administrateurs.stats.approved,
    }),
    [state.enseignants.stats, state.administrateurs.stats]
  );

  // Activités récentes (simulées pour l'instant)
  const recentActivities = useMemo(
    () => [
      {
        type: "enseignant_registered",
        title: "Nouvel enseignant inscrit",
        description: "Jean Dupont a créé un compte enseignant",
        time: "Il y a 5 minutes",
      },
      {
        type: "enseignant_approved",
        title: "Enseignant approuvé",
        description: "Marie Martin a été approuvée",
        time: "Il y a 1 heure",
      },
      {
        type: "admin_registered",
        title: "Nouvel administrateur",
        description: "Paul Bernard demande un accès admin",
        time: "Il y a 2 heures",
      },
    ],
    []
  );

  if (state.enseignants.loading || state.administrateurs.loading) {
    return <Loader text="Chargement du dashboard..." />;
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Vue d'ensemble de la plateforme ISSAM
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Enseignants"
          value={stats.totalEnseignants}
          icon={Users}
          color="blue"
          trend="up"
          trendValue="+12%"
        />
        <StatCard
          title="En attente"
          value={stats.enseignantsPending}
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="Enseignants actifs"
          value={stats.enseignantsActive}
          icon={CheckCircle}
          color="green"
          trend="up"
          trendValue="+8%"
        />
        <StatCard
          title="Administrateurs"
          value={stats.totalAdmins}
          icon={Shield}
          color="purple"
        />
      </div>

      {/* Grille 2 colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activités récentes */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Activités récentes
            </h2>
            <ActivityFeed activities={recentActivities} />
          </div>
        </div>

        {/* Alertes */}
        <div className="space-y-6">
          {/* Alertes enseignants */}
          {stats.enseignantsPending > 0 && (
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6" />
                <h3 className="text-lg font-bold">Enseignants en attente</h3>
              </div>
              <p className="text-yellow-100 mb-4">
                {stats.enseignantsPending} enseignant
                {stats.enseignantsPending > 1 ? "s" : ""} en attente de
                validation
              </p>
              <button
                onClick={() => (window.location.href = "/admin/enseignants")}
                className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Voir les demandes
              </button>
            </div>
          )}

          {/* Alertes admins */}
          {stats.adminsPending > 0 && (
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-6 h-6" />
                <h3 className="text-lg font-bold">Admins en attente</h3>
              </div>
              <p className="text-blue-100 mb-4">
                {stats.adminsPending} administrateur
                {stats.adminsPending > 1 ? "s" : ""} en attente d'approbation
              </p>
              <button
                onClick={() =>
                  (window.location.href = "/admin/administrateurs")
                }
                className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Voir les demandes
              </button>
            </div>
          )}

          {/* Carte de bienvenue si pas d'alertes */}
          {stats.enseignantsPending === 0 && stats.adminsPending === 0 && (
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
              <CheckCircle className="w-12 h-12 mb-3" />
              <h3 className="text-lg font-bold mb-2">Tout est à jour !</h3>
              <p className="text-green-100">
                Aucune demande en attente. La plateforme fonctionne
                parfaitement.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
