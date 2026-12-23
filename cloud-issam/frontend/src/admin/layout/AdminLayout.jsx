import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useAdmin } from "../../hooks/useAdmin";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { fetchAdminProfile, state } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const token = localStorage.getItem("access_token");
    console.log("TOKEN ", token);
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    console.log("user ", user);
    if (!token || user.role !== "admin") {
      navigate("/");
      return;
    }

    // Charger le profil admin
    fetchAdminProfile();
  }, [fetchAdminProfile, navigate]);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 lg:px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
