import React from 'react';
import { Mail, Calendar, MapPin, Shield, User } from 'lucide-react';
import Modal from '../shared/Modal';
import StatusBadge from '../shared/StatusBadge';

export default function AdminDetails({ isOpen, onClose, admin }) {
  if (!admin) return null;

  const getStatus = () => {
    return admin.is_approved ? 'approved' : 'pending';
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
      <Icon className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
        <p className="text-base font-medium text-gray-900 dark:text-white break-words">
          {value || 'Non renseigné'}
        </p>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Détails de l'administrateur"
      size="md"
    >
      <div className="space-y-6">
        {/* En-tête avec icône et statut */}
        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-800">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {admin.prenom} {admin.nom}
              </h3>
              <StatusBadge status={getStatus()} />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Demande envoyée le {new Date(admin.created_at).toLocaleDateString('fr-FR', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Informations personnelles */}
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <User className="w-5 h-5" />
            Informations personnelles
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4 space-y-0">
            <InfoRow 
              icon={Mail} 
              label="Email" 
              value={admin.user?.email} 
            />
            <InfoRow 
              icon={Calendar} 
              label="Date de naissance" 
              value={admin.date_naissance ? new Date(admin.date_naissance).toLocaleDateString('fr-FR') : null}
            />
            <InfoRow 
              icon={MapPin} 
              label="Lieu de naissance" 
              value={admin.lieu_naissance} 
            />
          </div>
        </div>

        {/* Statut du compte */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            État de la demande
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Statut</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                admin.is_approved 
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300' 
                  : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
              }`}>
                {admin.is_approved ? 'Approuvé' : 'En attente'}
              </span>
            </div>
            {admin.is_approved && admin.updated_at && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Approuvé le</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {new Date(admin.updated_at).toLocaleDateString('fr-FR')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Avertissement si non approuvé */}
        {!admin.is_approved && (
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl">
            <p className="text-sm text-yellow-800 dark:text-yellow-300">
              ⚠️ Cette demande d'administrateur est en attente de validation. Une fois approuvée, cette personne aura accès complet au panneau d'administration.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}