import React, {
  createContext,
  useReducer,
  useState,
  useCallback,
  useEffect,
  useContext,
} from "react";
import axiosInstance from "../../utils/intercepteur";

export const TeacherContext = createContext();


// État initial
const initialState = {
  teacher: null,
  selectedNiveau: "",
  selectedFiliere: "",
  selectedSpecialite: "",
  selectedMatiere: "",
  students: [],
  notes: {},
};

// ✅ AJOUTEZ CETTE FONCTION HELPER
const normalizeOptions = (data) => {
  if (!data) return [];
  if (!Array.isArray(data)) return [];

  return data.map((item) => {
    // Si c'est déjà une string, retourner tel quel
    if (typeof item === "string") {
      return { id: item, nom: item };
    }
    return item;
    // Si c'est un objet, extraire le nom (essayer différents champs)
    // return (
    //   item.nom || item.libelle || item.name || item.label || String(item.id)
    // );
  });
};

// Réducteur (reste identique)
const reducer = (state, action) => {
  switch (action.type) {
    case "SET_TEACHER":
      return { ...state, teacher: action.payload };

    case "SET_NIVEAU":
      return {
        ...state,
        selectedNiveau: action.payload,
        selectedFiliere: "",
        selectedSpecialite: "",
        selectedMatiere: "",
        students: [],
        notes: {},
      };

    case "SET_FILIERE":
      return {
        ...state,
        selectedFiliere: action.payload,
        selectedSpecialite: "",
        selectedMatiere: "",
        students: [],
        notes: {},
      };

    case "SET_SPECIALITE":
      return {
        ...state,
        selectedSpecialite: action.payload,
        selectedMatiere: "",
        students: [],
        notes: {},
      };

    case "SET_MATIERE":
      return {
        ...state,
        selectedMatiere: action.payload,
        students: [],
        notes: {},
      };

    case "SET_STUDENTS":
      return { ...state, students: action.payload };

    case "UPDATE_NOTE":
      return {
        ...state,
        notes: {
          ...state.notes,
          [action.payload.studentId]: {
            ...state.notes[action.payload.studentId],
            [action.payload.type]: action.payload.value,
          },
        },
      };

    case "SET_ALL_NOTES":
      return { ...state, notes: action.payload };

    case "RESET_NOTES":
      return { ...state, notes: {} };

    default:
      return state;
  }
};

export function TeacherProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [options, setOptions] = useState({
    niveaux: [],
    filieres: [],
    specialites: [],
    matieres: [],
  });

  // INITIALISATION AU MONTAGE
  useEffect(() => {
    const initializeData = async () => {
      try {
        setLoading(true);

        const [profileResponse, niveauxResponse] = await Promise.all([
          axiosInstance.get("/enseignant/profile/"),
          axiosInstance.get("/enseignant/niveaux/"),
        ]);

        dispatch({ type: "SET_TEACHER", payload: profileResponse.data });

        // Normaliser les niveaux
        const normalizedNiveaux = normalizeOptions(
          niveauxResponse.data.niveaux,
        );
        setOptions((prev) => ({ ...prev, niveaux: normalizedNiveaux }));
      } catch (err) {
        setError("Erreur lors de l'initialisation");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  // Récupérer les infos du prof connecté
  const fetchTeacherInfo = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get("/enseignant/profile/");
      dispatch({ type: "SET_TEACHER", payload: response.data });
    } catch (err) {
      setError("Erreur lors du chargement du profil");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Récupérer les niveaux du prof
  const fetchTeacherNiveaux = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/enseignant/niveaux/`);

      // Normaliser avant de stocker
      const normalizedNiveaux = normalizeOptions(response.data.niveaux);
      setOptions((prev) => ({ ...prev, niveaux: normalizedNiveaux }));
    } catch (err) {
      setError("Erreur lors du chargement des niveaux");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Récupérer les filières selon le niveau (AVEC NORMALISATION)
  const fetchFilieresByNiveau = useCallback(async (niveau) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/enseignant/filieres/`, {
        params: { niveau },
      });

      // Normaliser avant de stocker
      const normalizedFilieres = normalizeOptions(response.data.filieres);
      setOptions((prev) => ({ ...prev, filieres: normalizedFilieres }));
    } catch (err) {
      setError("Erreur lors du chargement des filières");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Récupérer les spécialités (AVEC NORMALISATION)
  const fetchSpecialites = useCallback(async (niveau, filiere) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/enseignant/specialites/`, {
        params: { niveau, filiere },
      });

      // Normaliser avant de stocker
      const normalizedSpecialites = normalizeOptions(response.data.specialites);
      setOptions((prev) => ({
        ...prev,
        specialites: normalizedSpecialites,
      }));
    } catch (err) {
      setError("Erreur lors du chargement des spécialités");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Récupérer les matières (AVEC NORMALISATION)
  const fetchMatieres = useCallback(async (niveau, filiere, specialite) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/enseignant/matieres/`, {
        params: { niveau, filiere, specialite },
      });
      console.log(response.status);
      console.log(response.data);
      console.log("==============================================");
      console.log("matieres " + response.data.matieres);
      console.log("==============================================");

      // Normaliser avant de stocker
      const normalizedMatieres = normalizeOptions(response.data.matieres);
      setOptions((prev) => ({ ...prev, matieres: normalizedMatieres }));
    } catch (err) {
      setError("Erreur lors du chargement des matières");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Récupérer la liste des étudiants (reste identique)
  const fetchStudents = useCallback(
    async (niveau, filiere, specialite, matiere) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get(`/enseignant/students/`, {
          params: { niveau, filiere, specialite, matiere },
        });
        dispatch({ type: "SET_STUDENTS", payload: response.data.students });

        const notesResponse = await axiosInstance.get(`/enseignant/notes/`, {
          params: { niveau, filiere, specialite, matiere_id: matiere },
        });
        console.log(":::::::::::note recu ::::::::::::::::::::::");
        console.log(notesResponse.data);
        const notesMap = {};
        notesResponse.data.notes.forEach((note) => {
          notesMap[note.etudiant] = {
            // ← "etudiant" et non "student_id"
            cc1: note.note_cc1 ?? "",
            sn1: note.note_sn1 ?? "",
            cc2: note.note_cc2 ?? "",
            sn2: note.note_sn2 ?? "",
          };
        });
        dispatch({ type: "SET_ALL_NOTES", payload: notesMap });
      } catch (err) {
        setError("Erreur lors du chargement des étudiants");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Enregistrer les notes (reste identique)
  const saveNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const notesArray = Object.entries(state.notes).map(
        ([studentId, notes]) => ({
          student_id: parseInt(studentId),
          matiere_id: state.selectedMatiere,
          note_cc1: notes.cc1 !== "" ? parseFloat(notes.cc1) : null,
          note_sn1: notes.sn1 !== "" ? parseFloat(notes.sn1) : null,
          note_cc2: notes.cc2 !== "" ? parseFloat(notes.cc2) : null,
          note_sn2: notes.sn2 !== "" ? parseFloat(notes.sn2) : null,
        }),
      );

      await axiosInstance.post(`/enseignant/notes/save/`, {
        notes: notesArray,
      });

      return { success: true, message: "Notes enregistrées avec succès !" };
    } catch (err) {
      setError("Erreur lors de l'enregistrement des notes");
      console.error(err);
      return { success: false, message: "Erreur lors de l'enregistrement" };
    } finally {
      setLoading(false);
    }
  }, [state.notes, state.selectedMatiere]);

  // Actions (restent identiques)
  const setNiveau = useCallback(
    (niveau) => {
      dispatch({ type: "SET_NIVEAU", payload: niveau });
      if (niveau) fetchFilieresByNiveau(niveau);
    },
    [fetchFilieresByNiveau],
  );

  const setFiliere = useCallback(
    (filiere) => {
      dispatch({ type: "SET_FILIERE", payload: filiere });
      if (filiere && state.selectedNiveau) {
        fetchSpecialites(state.selectedNiveau, filiere);
      }
    },
    [state.selectedNiveau, fetchSpecialites],
  );

  const setSpecialite = useCallback(
    (specialite) => {
      dispatch({ type: "SET_SPECIALITE", payload: specialite });
      if (specialite && state.selectedNiveau && state.selectedFiliere) {
        fetchMatieres(state.selectedNiveau, state.selectedFiliere, specialite);
      }
    },
    [state.selectedNiveau, state.selectedFiliere, fetchMatieres],
  );

  const setMatiere = useCallback(
    (matiere) => {
      dispatch({ type: "SET_MATIERE", payload: matiere });
      if (
        matiere &&
        state.selectedNiveau &&
        state.selectedFiliere &&
        state.selectedSpecialite
      ) {
        fetchStudents(
          state.selectedNiveau,
          state.selectedFiliere,
          state.selectedSpecialite,
          matiere,
          matiere.id,
        );
      }
    },
    [
      state.selectedNiveau,
      state.selectedFiliere,
      state.selectedSpecialite,
      fetchStudents,
    ],
  );

  const updateNote = useCallback((studentId, type, value) => {
    if (value !== "" && (isNaN(value) || value < 0 || value > 20)) {
      return;
    }
    dispatch({
      type: "UPDATE_NOTE",
      payload: { studentId, type, value },
    });
  }, []);

  const resetNotes = useCallback(() => {
    dispatch({ type: "RESET_NOTES" });
  }, []);

  const value = {
    state,
    loading,
    error,
    options,
    fetchTeacherInfo,
    fetchTeacherNiveaux,
    setNiveau,
    setFiliere,
    setSpecialite,
    setMatiere,
    updateNote,
    saveNotes,
    resetNotes,
    setError,
  };

  return (
    <TeacherContext.Provider value={value}>{children}</TeacherContext.Provider>
  );
}
