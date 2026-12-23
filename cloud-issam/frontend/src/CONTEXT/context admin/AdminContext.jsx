import React, { createContext, useReducer, useMemo, useCallback } from "react";
import axiosAdmin from "../../utils/axiosAdmin";

export const AdminContext = createContext();

// État initial
const initialState = {
  admin: null,
  enseignants: {
    data: [],
    filtered: [],
    loading: false,
    error: null,
    stats: { pending: 0, active: 0, rejected: 0, total: 0 },
  },
  administrateurs: {
    data: [],
    filtered: [],
    loading: false,
    error: null,
    stats: { pending: 0, approved: 0, rejected: 0, total: 0 },
  },
  filters: {
    searchQuery: "",
    statusFilter: "all",
    sortBy: "date",
    sortOrder: "desc",
  },
};

// Actions
const ACTIONS = {
  SET_ADMIN: "SET_ADMIN",
  SET_ENSEIGNANTS: "SET_ENSEIGNANTS",
  SET_ADMINISTRATEURS: "SET_ADMINISTRATEURS",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_FILTERS: "SET_FILTERS",
  UPDATE_ENSEIGNANT_STATUS: "UPDATE_ENSEIGNANT_STATUS",
  UPDATE_ADMIN_STATUS: "UPDATE_ADMIN_STATUS",
  CLEAR_ERROR: "CLEAR_ERROR",
};

// Reducer
function adminReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_ADMIN:
      return { ...state, admin: action.payload };

    case ACTIONS.SET_ENSEIGNANTS: {
      const data = action.payload;
      const stats = {
        pending: data.filter((e) => !e.is_active && e.is_verified).length,
        active: data.filter((e) => e.is_active).length,
        rejected: data.filter((e) => !e.is_verified).length,
        total: data.length,
      };
      return {
        ...state,
        enseignants: {
          ...state.enseignants,
          data,
          filtered: data,
          stats,
          loading: false,
        },
      };
    }

    case ACTIONS.SET_ADMINISTRATEURS: {
      const data = action.payload;
      const stats = {
        pending: data.filter((a) => !a.is_approved).length,
        approved: data.filter((a) => a.is_approved).length,
        rejected: 0, // À implémenter si nécessaire
        total: data.length,
      };
      return {
        ...state,
        administrateurs: {
          ...state.administrateurs,
          data,
          filtered: data,
          stats,
          loading: false,
        },
      };
    }

    case ACTIONS.SET_LOADING:
      return {
        ...state,
        [action.payload.entity]: {
          ...state[action.payload.entity],
          loading: action.payload.value,
        },
      };

    case ACTIONS.SET_ERROR:
      return {
        ...state,
        [action.payload.entity]: {
          ...state[action.payload.entity],
          error: action.payload.message,
          loading: false,
        },
      };

    case ACTIONS.SET_FILTERS: {
      const newFilters = { ...state.filters, ...action.payload };

      // Appliquer les filtres
      const filterData = (data) => {
        return data
          .filter((item) => {
            // Recherche
            const matchesSearch =
              item.nom
                ?.toLowerCase()
                .includes(newFilters.searchQuery.toLowerCase()) ||
              item.prenom
                ?.toLowerCase()
                .includes(newFilters.searchQuery.toLowerCase()) ||
              item.user?.email
                ?.toLowerCase()
                .includes(newFilters.searchQuery.toLowerCase());

            // Filtre de statut
            let matchesStatus = true;
            if (newFilters.statusFilter !== "all") {
              if (action.payload.entity === "enseignants") {
                matchesStatus =
                  (newFilters.statusFilter === "pending" &&
                    !item.is_active &&
                    item.is_verified) ||
                  (newFilters.statusFilter === "active" && item.is_active) ||
                  (newFilters.statusFilter === "rejected" && !item.is_verified);
              } else {
                matchesStatus =
                  (newFilters.statusFilter === "pending" &&
                    !item.is_approved) ||
                  (newFilters.statusFilter === "approved" && item.is_approved);
              }
            }

            return matchesSearch && matchesStatus;
          })
          .sort((a, b) => {
            // Tri
            const order = newFilters.sortOrder === "asc" ? 1 : -1;
            if (newFilters.sortBy === "name") {
              return order * a.nom.localeCompare(b.nom);
            }
            if (newFilters.sortBy === "date") {
              return order * (new Date(b.created_at) - new Date(a.created_at));
            }
            return 0;
          });
      };

      return {
        ...state,
        filters: newFilters,
        [action.payload.entity]: {
          ...state[action.payload.entity],
          filtered: filterData(state[action.payload.entity].data),
        },
      };
    }

    case ACTIONS.UPDATE_ENSEIGNANT_STATUS: {
      const updatedData = state.enseignants.data.map((e) =>
        e.id === action.payload.id ? { ...e, ...action.payload.updates } : e
      );
      return {
        ...state,
        enseignants: {
          ...state.enseignants,
          data: updatedData,
          filtered: updatedData,
        },
      };
    }

    case ACTIONS.UPDATE_ADMIN_STATUS: {
      const updatedData = state.administrateurs.data.map((a) =>
        a.id === action.payload.id ? { ...a, ...action.payload.updates } : a
      );
      return {
        ...state,
        administrateurs: {
          ...state.administrateurs,
          data: updatedData,
          filtered: updatedData,
        },
      };
    }

    case ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        [action.payload.entity]: {
          ...state[action.payload.entity],
          error: null,
        },
      };

    default:
      return state;
  }
}

// Provider
export function AdminProvider({ children }) {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  // Récupérer le profil admin
  const fetchAdminProfile = useCallback(async () => {
    try {
      const response = await axiosAdmin.get("/admin/profile/");
      console.log("response data ", response.da);
      dispatch({ type: ACTIONS.SET_ADMIN, payload: response.data });
    } catch (error) {
      console.error("Erreur profil admin:", error);
    }
  }, []);

  // Récupérer les enseignants
  const fetchEnseignants = useCallback(async () => {
    dispatch({
      type: ACTIONS.SET_LOADING,
      payload: { entity: "enseignants", value: true },
    });
    try {
      const response = await axiosAdmin.get("/admin/enseignants/");
      dispatch({
        type: ACTIONS.SET_ENSEIGNANTS,
        payload: response.data.enseignants || [],
      });
    } catch (error) {
      dispatch({
        type: ACTIONS.SET_ERROR,
        payload: {
          entity: "enseignants",
          message: "Erreur lors du chargement des enseignants",
        },
      });
    }
  }, []);

  // Récupérer les administrateurs
  const fetchAdministrateurs = useCallback(async () => {
    dispatch({
      type: ACTIONS.SET_LOADING,
      payload: { entity: "administrateurs", value: true },
    });
    try {
      const response = await axiosAdmin.get("/admin/administrateurs/");
      dispatch({
        type: ACTIONS.SET_ADMINISTRATEURS,
        payload: response.data.administrateurs || [],
      });
    } catch (error) {
      dispatch({
        type: ACTIONS.SET_ERROR,
        payload: {
          entity: "administrateurs",
          message: "Erreur lors du chargement des administrateurs",
        },
      });
    }
  }, []);

  // Valider un enseignant
  const validateEnseignant = useCallback(async (id, approved, reason = "") => {
    try {
      await axiosAdmin.post(`/admin/enseignants/${id}/validate/`, {
        approved,
        reason,
      });

      // Mettre à jour localement
      dispatch({
        type: ACTIONS.UPDATE_ENSEIGNANT_STATUS,
        payload: { id, updates: { is_active: approved } },
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || "Erreur" };
    }
  }, []);

  // Approuver un administrateur
  const approveAdministrateur = useCallback(
    async (id, approved, reason = "") => {
      try {
        await axiosAdmin.post(`/admin/administrateurs/${id}/approve/`, {
          approved,
          reason,
        });

        // Mettre à jour localement
        dispatch({
          type: ACTIONS.UPDATE_ADMIN_STATUS,
          payload: { id, updates: { is_approved: approved } },
        });

        return { success: true };
      } catch (error) {
        return {
          success: false,
          error: error.response?.data?.error || "Erreur",
        };
      }
    },
    []
  );

  // Mettre à jour les filtres
  const setFilters = useCallback((filters, entity) => {
    dispatch({
      type: ACTIONS.SET_FILTERS,
      payload: { ...filters, entity },
    });
  }, []);

  const value = useMemo(
    () => ({
      state,
      fetchAdminProfile,
      fetchEnseignants,
      fetchAdministrateurs,
      validateEnseignant,
      approveAdministrateur,
      setFilters,
    }),
    [
      state,
      fetchAdminProfile,
      fetchEnseignants,
      fetchAdministrateurs,
      validateEnseignant,
      approveAdministrateur,
      setFilters,
    ]
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}
