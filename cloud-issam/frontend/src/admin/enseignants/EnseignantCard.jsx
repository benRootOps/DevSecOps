import React, { useState } from "react";
import {
  Mail,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import Button from "../shared/Button";
import ValidationModal from "./ValidationModal";
import EnseignantDetails from "./EnseignantDetails";

export default function EnseignantCard({ enseignant, onValidate }) {
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [validationType, setValidationType] = useState(null);

  const handleValidate = (type) => {
    setValidationType(type);
    setShowValidationModal(true);
  };

  const handleConfirmValidation = async (reason) => {
    const success = await onValidate(
      enseignant.id,
      validationType === "approve",
      reason
    );
    if (success) {
      setShowValidationModal(false);
    }
  };

  const getStatus = () => {
    if (!enseignant.is_verified) return "rejected";
    if (!enseignant.is_active) return "pending";
    return "active";
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {enseignant.prenom?.[0]}
              {enseignant.nom?.[0]}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {enseignant.prenom} {enseignant.nom}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {enseignant.user?.email}
              </p>
            </div>
          </div>
          <StatusBadge status={getStatus()} />
        </div>

        {/* Infos */}
        <div className="space-y-2 mb-4">
          {enseignant.date_naissance && (
            <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {new Date(enseignant.date_naissance).toLocaleDateString("fr-FR")}
            </p>
          )}
          {enseignant.lieu_naissance && (
            <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {enseignant.lieu_naissance}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={Eye}
            onClick={() => setShowDetailsModal(true)}
            className="flex-1"
          >
            Détails
          </Button>
          {getStatus() === "pending" && (
            <>
              <Button
                variant="success"
                size="sm"
                icon={CheckCircle}
                onClick={() => handleValidate("approve")}
              >
                Approuver
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={XCircle}
                onClick={() => handleValidate("reject")}
              >
                Rejeter
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <ValidationModal
        isOpen={showValidationModal}
        onClose={() => setShowValidationModal(false)}
        onConfirm={handleConfirmValidation}
        type={validationType}
        name={`${enseignant.prenom} ${enseignant.nom}`}
      />
      <EnseignantDetails
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        enseignant={enseignant}
      />
    </>
  );
}
