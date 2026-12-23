import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  LogOut,
  GraduationCap,
  Cloud,
  BookOpen,
  CalendarDays,
  CalendarClock,
  School2Icon,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { COLORS } from "../../utils/constants";
import PeriodeSaisieModal from "../enseignants/PeriodeSaisiModal";

const menuItems = [
  { path: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/admin/enseignants", icon: Users, label: "Enseignants" },
  { path: "/admin/administrateurs", icon: Shield, label: "Administrateurs" },
  { path: "/admin/settings", icon: Settings, label: "Paramètres" },
];

function ModalButton({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all group
        text-gray-700 dark:text-gray-300
        hover:bg-gray-100 dark:hover:bg-gray-700"
    >
      <Icon className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
      <span className="font-medium">{label}</span>
    </button>
  );
}

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [periodeOpen, setPeriodeOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800
          border-r border-gray-200 dark:border-gray-700
          transform transition-transform duration-300 lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
              <Cloud className="w-8 h-8" style={{ color: COLORS.blue }} />
              <GraduationCap
                className="w-4 h-4 absolute -bottom-1 -right-1"
                style={{ color: COLORS.yellow }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ISSAM
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Admin Panel
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {/* Liens classiques */}
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={`w-5 h-5 ${
                        isActive
                          ? "text-white"
                          : "text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      }`}
                    />
                    <span className="font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}

            {/* Séparateur */}
            <div className="pt-3 pb-1">
              <p className="px-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Gestion académique
              </p>
            </div>

            {/* Référentiel → page dédiée */}
            <NavLink
              to="/admin/pages"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <BookOpen
                    className={`w-5 h-5 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    }`}
                  />
                  <span className="font-medium">Référentiel</span>
                </>
              )}
            </NavLink>
            {/*pages des étudaints*/}
            <NavLink
              to="/admin/inscription-etudiant"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <School2Icon
                    className={`w-5 h-5 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    }`}
                  />
                  <span className="font-medium">Etudiants</span>
                </>
              )}
            </NavLink>

            {/* Périodes de saisie → modal */}
            <ModalButton
              icon={CalendarClock}
              label="Périodes de saisie"
              onClick={() => {
                setPeriodeOpen(true);
                onClose();
              }}
            />

            <NavLink
              to="/admin/planning"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <CalendarDays
                    className={`w-5 h-5 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    }`}
                  />
                  <span className="font-medium">Planning</span>
                </>
              )}
            </NavLink>
          </nav>

          {/* Logout */}
          <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg
                text-gray-700 dark:text-gray-300
                hover:bg-red-50 dark:hover:bg-red-900/20
                hover:text-red-600 dark:hover:text-red-400
                transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Modal Périodes */}
      <PeriodeSaisieModal
        isOpen={periodeOpen}
        onClose={() => setPeriodeOpen(false)}
        annee={localStorage.getItem("annee_academique") || "2025-2026"}
      />
    </>
  );
}
