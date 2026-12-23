// Couleurs du thème
export const COLORS = {
  yellow: '#FDB913',
  blue: '#1E40AF',
  lightBlue: '#3B82F6',
  brown: '#78350F',
  gray: '#F3F4F6',
};

// Statuts des enseignants
export const ENSEIGNANT_STATUS = {
  PENDING: 'pending',
  ACTIVE: 'active',
  REJECTED: 'rejected'
};

// Statuts des admins
export const ADMIN_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

// Labels de statut
export const STATUS_LABELS = {
  pending: 'En attente',
  active: 'Actif',
  approved: 'Approuvé',
  rejected: 'Rejeté'
};

// Couleurs de badges (light mode / dark mode)
export const BADGE_COLORS = {
  pending: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    text: 'text-yellow-800 dark:text-yellow-300',
    border: 'border-yellow-200 dark:border-yellow-700'
  },
  active: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-800 dark:text-green-300',
    border: 'border-green-200 dark:border-green-700'
  },
  approved: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-800 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-700'
  },
  rejected: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-800 dark:text-red-300',
    border: 'border-red-200 dark:border-red-700'
  }
};