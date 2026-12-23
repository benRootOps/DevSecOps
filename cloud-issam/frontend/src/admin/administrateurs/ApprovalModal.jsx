import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Shield } from 'lucide-react';
import Modal from '../shared/Modal';
import Button from '../shared/Button';

export default function ApprovalModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  type = 'approve', 
  name 
}) {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const isApproval = type === 'approve';

  const handleConfirm = async () => {
    if (!isApproval && !reason.trim()) {
      alert('Veuillez indiquer une raison pour le rejet');
      return;
    }

    setLoading(true);
    try {
      await onConfirm(reason);
      setReason('');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setReason('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="md"
    >
      <div className="text-center mb-6">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
          isApproval 
            ? 'bg-purple-100 dark:bg-purple-900/30' 
            : 'bg-red-100 dark:bg-red-900/30'
        }`}>
          {isApproval ? (
            <Shield className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          ) : (
            <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {isApproval ? 'Approuver cet administrateur' : 'Rejeter cette demande'}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400">
          {isApproval ? (
            <>
              Êtes-vous sûr de vouloir accorder les droits d'administrateur à <strong className="text-gray-900 dark:text-white">{name}</strong> ?
              <br />
              Cette personne aura accès au panneau d'administration.
            </>
          ) : (
            <>
              Êtes-vous sûr de vouloir rejeter la demande d'administrateur de <strong className="text-gray-900 dark:text-white">{name}</strong> ?
            </>
          )}
        </p>
      </div>

      {/* Raison du rejet */}
      {!isApproval && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Raison du rejet <span className="text-red-500">*</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Expliquez pourquoi cette demande est rejetée..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Cette raison sera visible par le demandeur.
          </p>
        </div>
      )}

      {/* Warning */}
      {isApproval && (
        <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg mb-6">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-red-800 dark:text-red-300">
            <p className="font-semibold mb-1">⚠️ Attention - Privilèges d'administrateur</p>
            <p>
              Cette personne pourra :
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Valider ou rejeter des enseignants</li>
              <li>Approuver d'autres administrateurs</li>
              <li>Accéder à toutes les données de la plateforme</li>
              <li>Modifier les paramètres du système</li>
            </ul>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          variant="secondary"
          onClick={handleClose}
          disabled={loading}
          className="flex-1"
        >
          Annuler
        </Button>
        <Button
          variant={isApproval ? 'primary' : 'danger'}
          onClick={handleConfirm}
          loading={loading}
          disabled={loading || (!isApproval && !reason.trim())}
          className="flex-1"
        >
          {isApproval ? 'Approuver' : 'Rejeter'}
        </Button>
      </div>
    </Modal>
  );
}