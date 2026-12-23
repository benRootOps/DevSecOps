import React, { useContext, useState } from "react";
import {
  TeacherContext,
  TeacherProvider,
} from "../CONTEXT/enseignant context/TeacherContext";
import {
  Cloud,
  GraduationCap,
  Sparkles,
  LogOut,
  User,
  Settings,
  Bell,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Logo animé CLOUD ISSAM
function AnimatedLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Cloud className="w-8 h-8 text-blue-600 animate-pulse" />
        <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
      </div>
      <div className="relative">
        <h1
          className="text-2xl font-extrabold tracking-tight"
          style={{
            background: `linear-gradient(135deg, ${colors.blue} 0%, ${colors.yellow} 50%, ${colors.blue} 100%)`,
            backgroundSize: "200% 200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "gradient 3s ease infinite",
          }}
        >
          CLOUD ISSAM
        </h1>
      </div>
      <GraduationCap className="w-8 h-8 text-yellow-500 animate-pulse" />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}

// Avatar avec initiales
function UserAvatar({ name, size = "md" }) {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  // Extraire les initiales
  const getInitials = (fullName) => {
    if (!fullName) return "EN";
    const names = fullName.trim().split(" ");
    if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };

  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const initials = getInitials(name);

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`${sizes[size]} rounded-full flex items-center justify-center font-bold text-white shadow-lg hover:shadow-xl transition-all cursor-pointer`}
        style={{
          background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
        }}
      >
        {initials}
      </button>

      {/* Dropdown menu */}
      {showDropdown && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowDropdown(false)}
          />
          <div
            className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-2xl z-20 border"
            style={{ borderColor: colors.blue }}
          >
            <div className="p-4 border-b">
              <p className="font-semibold text-gray-800">{name}</p>
              <p className="text-sm text-gray-500">Enseignant</p>
            </div>

            <div className="py-2">
              <button className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-gray-700">
                <User className="w-4 h-4" />
                Mon profil
              </button>
              <button className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-gray-700">
                <Settings className="w-4 h-4" />
                Paramètres
              </button>
            </div>

            <div className="border-t py-2">
              <button
                className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-3 text-red-600 font-medium"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                Se déconnecter
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function DashboardHeader() {
  const { state } = useContext(TeacherContext);
  const teacherName = state.teacher
    ? `${state.teacher.prenom} ${state.teacher.nom}`
    : "Enseignant";
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-md border-b"
      style={{ borderColor: colors.gray }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <AnimatedLogo />
          </div>

          {/* Actions de droite */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button
              className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" style={{ color: colors.blue }} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Nom de l'enseignant */}
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-gray-800">
                {teacherName}
              </p>
              <p className="text-xs text-gray-500">Enseignant</p>
            </div>

            {/* Avatar */}
            <UserAvatar name={teacherName} size="md" />
          </div>
        </div>
      </div>
    </header>
  );
}
