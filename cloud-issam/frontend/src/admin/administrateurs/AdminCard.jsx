import React, { useState } from "react";
import {
  Mail,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
  Shield,
} from "lucide-react";
import StatusBadge from "../shared/StatusBadge";
import Button from "../shared/Button";
import ApprovalModal from "./ApprovalModal";
import AdminDetails from "./AdminDetails";

export default function AdminCard({ admin, onApprove }) {
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [approvalType, setApprovalType] = useState(null);

  const handleApprove = (type) => {
    setApprovalType(type);
    setShowApprovalModal(true);
  };

  const handleConfirmApproval = async (reason) => {
    const success = await onApprove(
      admin.id,
      approvalType === "approve",
      reason
    );
    if (success) {
      setShowApprovalModal(false);
    }
  };

  const getStatus = () => {
    return admin.is_approved ? "approved" : "pending";
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {admin.prenom} {admin.nom}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <Mail className="w-3 h-3" />
                {admin.user?.email}
              </p>
            </div>
          </div>
          <StatusBadge status={getStatus()} />
        </div>

        {/* Infos */}
        <div className="space-y-2 mb-4">
          {admin.date_naissance && (
            <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {new Date(admin.date_naissance).toLocaleDateString("fr-FR")}
            </p>
          )}
          {admin.lieu_naissance && (
            <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {admin.lieu_naissance}
            </p>
          )}
          <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Inscrit le {new Date(admin.created_at).toLocaleDateString("fr-FR")}
          </p>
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
          {!admin.is_approved && (
            <>
              <Button
                variant="success"
                size="sm"
                icon={CheckCircle}
                onClick={() => handleApprove("approve")}
              >
                Approuver
              </Button>
              <Button
                variant="danger"
                size="sm"
                icon={XCircle}
                onClick={() => handleApprove("reject")}
              >
                Rejeter
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <ApprovalModal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        onConfirm={handleConfirmApproval}
        type={approvalType}
        name={`${admin.prenom} ${admin.nom}`}
      />
      <AdminDetails
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        admin={admin}
      />
    </>
  );
}
