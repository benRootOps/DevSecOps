import React from 'react';
import { 
  Mail, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  Award,
  User
} from 'lucide-react';
import Modal from '../shared/Modal';
import StatusBadge from '../shared/StatusBadge';

export default function EnseignantDetails({ isOpen, onClose, enseignant }) {
  if (!enseignant) return null;

  const getStatus = () => {
    if (!enseignant.is_verified) return 'rejected';
    if (!enseignant.is_active) return 'pending';
    return 'active';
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
      title="Détails de l'enseignant"
      size="lg"
    >
      <div className="space-y-6">
        {/* En-tête avec photo et statut */}
        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
            {enseignant.prenom?.[0]}{enseignant.nom?.[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {enseignant.prenom} {enseignant.nom}
              </h3>
              <StatusBadge status={getStatus()} />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Inscrit le {new Date(enseignant.created_at).toLocaleDateString('fr-FR', { 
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
              value={enseignant.user?.email} 
            />
            <InfoRow 
              icon={Calendar} 
              label="Date de naissance" 
              value={enseignant.date_naissance ? new Date(enseignant.date_naissance).toLocaleDateString('fr-FR') : null}
            />
            <InfoRow 
              icon={MapPin} 
              label="Lieu de naissance" 
              value={enseignant.lieu_naissance} 
            />
          </div>
        </div>

        {/* Informations académiques */}
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Informations académiques
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4">
            {/* Niveaux */}
            {enseignant.niveaux_enseignes && enseignant.niveaux_enseignes.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Niveaux enseignés</p>
                <div className="flex flex-wrap gap-2">
                  {enseignant.niveaux_enseignes.map((niveau, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {niveau}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Filières */}
            {enseignant.filieres && enseignant.filieres.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Filières</p>
                <div className="flex flex-wrap gap-2">
                  {enseignant.filieres.map((filiere, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium"
                    >
                      {filiere}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Spécialités */}
            {enseignant.specialites_enseignees && enseignant.specialites_enseignees.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <Award className="w-4 h-4 inline mr-1" />
                  Spécialités
                </p>
                <div className="flex flex-wrap gap-2">
                  {enseignant.specialites_enseignees.map((spec, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Matières */}
            {enseignant.matieres_enseignees && enseignant.matieres_enseignees.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <BookOpen className="w-4 h-4 inline mr-1" />
                  Matières enseignées ({enseignant.matieres_enseignees.length})
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {enseignant.matieres_enseignees.map((matiere, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-lg text-sm"
                    >
                      {matiere}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Statut du compte */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            État du compte
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Email vérifié</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                enseignant.is_verified 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' 
                  : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
              }`}>
                {enseignant.is_verified ? 'Oui' : 'Non'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Compte actif</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                enseignant.is_active 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' 
                  : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
              }`}>
                {enseignant.is_active ? 'Oui' : 'En attente'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}