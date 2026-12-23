import React, { useState, useEffect, useContext } from "react";
import {
  TeacherContext,
  TeacherProvider,
} from "../CONTEXT/enseignant context/TeacherContext";
import DashboardHeader from "./DashboardHeader";
import DashboardTabs from "./DashboardTabs";
import NotesFilters from "./NotesFilters";
import StudentsNotesTable from "./StudentsNotesTable";
import { BarChart3, Users, Calendar } from "lucide-react";
import MonProfil from "./MonProfil";
import Resultats from "./Resultats";
import Planning from "./Planning";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Composant placeholder pour les autres onglets
function PlaceholderTab({ icon: Icon, title, description }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-12 text-center">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{
          background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
        }}
      >
        <Icon className="w-10 h-10 text-white" />
      </div>
      <h2 className="text-2xl font-bold mb-2" style={{ color: colors.blue }}>
        {title}
      </h2>
      <p className="text-gray-600">{description}</p>
      <p className="text-sm text-gray-500 mt-4">
        Cette fonctionnalité sera bientôt disponible
      </p>
    </div>
  );
}

function DashboardContent() {
  const [activeTab, setActiveTab] = useState("notes");

  // Rendu selon l'onglet actif
  const renderTabContent = () => {
    switch (activeTab) {
      case "notes":
        return (
          <>
            <NotesFilters />
            <StudentsNotesTable />
          </>
        );

      case "resultats":
        return <Resultats />;

      case "etudiants":
        return <MonProfil />;

      case "planning":
        return <Planning />;
      case "profil":
        return (
          <PlaceholderTab
            icon={Calendar}
            title="profil"
            description="Consultez votre emploi du temps et vos cours à venir"
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.gray }}>
      <DashboardHeader />
      <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>© 2026 CLOUD ISSAM - Plateforme de gestion académique</p>
          <p className="mt-1">Version 1.0.0</p>
        </div>
      </footer>
    </div>
  );
}

export default function TeacherDashboard() {
  return (
    <TeacherProvider>
      <DashboardContent />
    </TeacherProvider>
  );
}
