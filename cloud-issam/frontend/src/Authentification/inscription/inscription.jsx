import React, { useContext, useState } from "react";
import { RegisterContext } from "../../CONTEXT/context inscription/registerContext";
import AcademicInfo from "./composant inscription/infoAcademic";
import PersonalInfo from "./composant inscription/InfoPersonnel";
import MatiereSelection from "./composant inscription/matiereSelect";
import { GraduationCap, Cloud, Sparkles, Shield, Users } from "lucide-react";
import { LogIn } from "lucide-react";
import AdminRegisterForm from "./composant inscription/AdminRegisterForm";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Composant Logo animé
function AnimatedLogo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      <div className="relative">
        <Cloud className="w-12 h-12 text-blue-600 animate-pulse" />
        <Sparkles className="w-6 h-6 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
      </div>
      <div className="relative">
        <h1
          className="text-5xl font-extrabold tracking-tight"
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
        <div
          className="absolute -bottom-1 left-0 right-0 h-1 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${colors.yellow}, ${colors.blue})`,
            animation: "shimmer 2s ease-in-out infinite",
          }}
        />
      </div>
      <GraduationCap className="w-12 h-12 text-yellow-500 animate-pulse" />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 1; transform: translateX(-100%); }
          50% { opacity: 0.7; transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}

// Composant Switch pour choisir le type d'inscription
function UserTypeSwitch({ userType, setUserType }) {
  return (
    <div className="flex justify-center mb-8">
      <div
        className="inline-flex rounded-lg border-2 p-1"
        style={{ borderColor: colors.blue }}
      >
        <button
          onClick={() => setUserType("enseignant")}
          className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
            userType === "enseignant" ? "shadow-lg" : ""
          }`}
          style={{
            background:
              userType === "enseignant"
                ? `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`
                : "transparent",
            color: userType === "enseignant" ? "white" : colors.blue,
          }}
        >
          <Users className="w-5 h-5" />
          Enseignant
        </button>
        <button
          onClick={() => setUserType("admin")}
          className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
            userType === "admin" ? "shadow-lg" : ""
          }`}
          style={{
            background:
              userType === "admin"
                ? `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`
                : "transparent",
            color: userType === "admin" ? "white" : colors.blue,
          }}
        >
          <Shield className="w-5 h-5" />
          Administrateur
        </button>
      </div>
    </div>
  );
}

// Composant barre de progression (uniquement pour enseignants)
function ProgressBar({ currentStep }) {
  const steps = [
    { num: 1, label: "Informations personnelles" },
    { num: 2, label: "Niveau & Filière" },
    { num: 3, label: "Matières" },
  ];

  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative">
        {/* Ligne de fond */}
        <div
          className="absolute top-5 left-0 h-1 bg-gray-300 transition-all duration-500 rounded-full"
          style={{
            width: "100%",
            zIndex: 0,
          }}
        />

        {/* Ligne de progression animée */}
        <div
          className="absolute top-5 left-0 h-1 transition-all duration-500 rounded-full"
          style={{
            width: `${progressPercentage}%`,
            background: `linear-gradient(90deg, ${colors.blue}, ${colors.yellow})`,
            zIndex: 1,
            boxShadow: `0 0 10px ${colors.yellow}`,
          }}
        />

        {/* Étapes */}
        {steps.map((step) => (
          <div
            key={step.num}
            className="flex flex-col items-center relative z-10"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                currentStep >= step.num
                  ? "text-white shadow-lg transform scale-110"
                  : "bg-gray-300 text-gray-600"
              }`}
              style={{
                background:
                  currentStep >= step.num
                    ? `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`
                    : undefined,
              }}
            >
              {currentStep > step.num ? "✓" : step.num}
            </div>
            <span
              className={`mt-2 text-xs text-center max-w-[100px] transition-all ${
                currentStep >= step.num ? "font-semibold" : "text-gray-500"
              }`}
              style={{
                color: currentStep >= step.num ? colors.blue : undefined,
              }}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      {/* Pourcentage de progression */}
      <div className="text-center mt-4">
        <span className="text-sm font-medium" style={{ color: colors.blue }}>
          Progression: {Math.round(progressPercentage)}%
        </span>
      </div>
    </div>
  );
}

// Composant principal
export default function RegisterForm() {
  const { etape, error, loading } = useContext(RegisterContext);
  const [userType, setUserType] = useState("enseignant"); // 'enseignant' ou 'admin'

  return (
    <div
      className="min-h-screen py-8 px-4 relative overflow-hidden"
      style={{ backgroundColor: colors.gray }}
    >
      {/* Éléments décoratifs animés */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.yellow }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.blue, animationDelay: "1s" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          {/* Logo et titre animés */}
          <div className="text-center mb-4">
            <AnimatedLogo />
          </div>

          {/* Switch Enseignant / Admin */}
          <UserTypeSwitch userType={userType} setUserType={setUserType} />

          {/* Titre selon le type */}
          <div className="text-center mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: colors.blue }}
            >
              {userType === "enseignant"
                ? "INSCRIPTION ENSEIGNANT"
                : "INSCRIPTION ADMINISTRATEUR"}
            </h2>
            <p className="text-gray-600">
              Institut Supérieur des Sciences, Arts et Métiers
            </p>
          </div>

          {/* Barre de progression (uniquement pour enseignants) */}
          {userType === "enseignant" && <ProgressBar currentStep={etape} />}

          {/* Message d'erreur global */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg animate-shake">
              <div className="flex items-center">
                <span className="text-xl mr-2">⚠️</span>
                <div>
                  <p className="font-semibold">Erreur</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Indicateur de chargement global */}
          {loading && (
            <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-700 rounded-lg">
              <div className="flex items-center">
                <span className="animate-spin text-xl mr-2">⏳</span>
                <p className="text-sm">Chargement en cours...</p>
              </div>
            </div>
          )}

          {/* Contenu selon le type d'utilisateur */}
          <div className="mt-8">
            {userType === "enseignant" ? (
              <>
                {etape === 1 && <PersonalInfo />}
                {etape === 2 && <AcademicInfo />}
                {etape === 3 && <MatiereSelection />}
              </>
            ) : (
              <AdminRegisterForm />
            )}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t text-center text-sm text-gray-500">
            <p className="flex items-center justify-center gap-2">
              <Cloud className="w-4 h-4" />© 2026 CLOUD ISSAM - Plateforme de
              gestion académique
            </p>
            <p className="mt-1">
              Besoin d'aide ? Contactez-nous à josephbenjaminmba@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Bouton flottant de connexion */}
      <button
        onClick={() => (window.location.href = "/")}
        className="fixed bottom-29 left-47 bg-gradient-to-r animate-bounce text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 z-40"
        title="se connecter"
        style={{
          background: `linear-gradient(135deg, ${colors.blue} 0%, ${colors.yellow} 50%, ${colors.blue} 100%)`,
          backgroundSize: "200% 200%",
        }}
      >
        <LogIn className="w-6 h-6" />
      </button>
    </div>
  );
}
