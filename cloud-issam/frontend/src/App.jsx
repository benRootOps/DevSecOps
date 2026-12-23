import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Authentification
import RegisterForm from "./Authentification/inscription/inscription";
import LoginForm from "./Authentification/login/login";
import OTPVerification from "./Authentification/code/OTPVerification";

// Enseignant
import TeacherDashboard from "./enseignant/DashboardContent";
//inscription étudiants
import EtudiantsPage from "./admin/inscription-etudiant/EtudiantsPages";
// Admin
import AdminLayout from "./admin/layout/AdminLayout";
import DashboardHome from "./admin/dashboard/DashboardHome";
import EnseignantsPage from "./admin/pages/EnseignantsPage";
import AdministrateursPage from "./admin/pages/AdministrateursPage";
import Referentiel from "./admin/pages/Referentiel";
import PlanningPage from "./admin/planning/PlanningPage";

// Test
import SpinnerTutorial from "./test/spinner";
import Appli from "./test/appli";

// Contexts
import { RegisterProvider } from "./CONTEXT/context inscription/registerContext";
import { ThemeProvider } from "./CONTEXT/ThemeContext/ThemeContext";
import { AdminProvider } from "./CONTEXT/context admin/AdminContext";

function App() {
  return (
    <Router>
      <ThemeProvider>
        <RegisterProvider>
          <AdminProvider>
            <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/otp" element={<OTPVerification />} />

              {/* Routes de test */}
              <Route path="/spinner" element={<SpinnerTutorial />} />
              <Route path="/test" element={<Appli />} />

              {/* Routes enseignant */}
              <Route path="/enseignant" element={<TeacherDashboard />} />

              {/* Routes admin — toutes dans AdminLayout */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardHome />} />
                <Route path="dashboard" element={<DashboardHome />} />
                <Route path="enseignants" element={<EnseignantsPage />} />
                <Route
                  path="administrateurs"
                  element={<AdministrateursPage />}
                />
                {/* Référentiel dans le layout — sidebar visible */}
                <Route path="pages" element={<Referentiel />} />
                <Route
                  path="inscription-etudiant"
                  element={<EtudiantsPage />}
                />

                <Route path="planning" element={<PlanningPage />} />
              </Route>

              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="min-h-screen flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                      <h1 className="text-6xl font-bold text-gray-900">404</h1>
                      <p className="text-xl text-gray-600 mb-6">
                        Page non trouvée
                      </p>
                      <a
                        href="/"
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Retour à l'accueil
                      </a>
                    </div>
                  </div>
                }
              />
            </Routes>
          </AdminProvider>
        </RegisterProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
