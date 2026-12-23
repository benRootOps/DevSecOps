import React from 'react';
import { Filter, SortAsc, SortDesc } from 'lucide-react';
import SearchBar from '../shared/SearchBar';
import {useAdmin} from '../../hooks/useAdmin';

const statusOptions = [
  { value: 'all', label: 'Tous' },
  { value: 'pending', label: 'En attente' },
  { value: 'active', label: 'Actifs' },
  { value: 'rejected', label: 'Rejetés' }
];

const sortOptions = [
  { value: 'date', label: 'Date d\'inscription' },
  { value: 'name', label: 'Nom' }
];

export default function EnseignantFilters() {
  const { state, setFilters } = useAdmin();
  const filters = state.filters;

  const handleSearchChange = (value) => {
    setFilters({ searchQuery: value }, 'enseignants');
  };

  const handleStatusChange = (value) => {
    setFilters({ statusFilter: value }, 'enseignants');
  };

  const handleSortChange = (value) => {
    setFilters({ sortBy: value }, 'enseignants');
  };

  const toggleSortOrder = () => {
    setFilters({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' }, 'enseignants');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Recherche */}
        <div className="flex-1">
          <SearchBar
            value={filters.searchQuery}
            onChange={handleSearchChange}
            onClear={() => handleSearchChange('')}
            placeholder="Rechercher par nom, prénom ou email..."
          />
        </div>

        {/* Filtre par statut */}
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <select
            value={filters.statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tri */}
        <div className="flex items-center gap-2">
          <select
            value={filters.sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            onClick={toggleSortOrder}
            className="p-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {filters.sortOrder === 'asc' ? (
              <SortAsc className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <SortDesc className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}