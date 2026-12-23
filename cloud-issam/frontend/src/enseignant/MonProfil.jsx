import React, { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Layers,
  BookOpen,
  GitBranch,
  Library,
  ChevronDown,
} from "lucide-react";
import axiosInstance from "../utils/intercepteur";

const colors = { yellow: "#FDB913", blue: "#1E40AF", gray: "#F3F4F6" };

// ─── Toast léger ──────────────────────────────────────────────────────────
function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium mb-4
      ${
        message.type === "success"
          ? "bg-green-50 text-green-700 border border-green-200"
          : "bg-red-50 text-red-700 border border-red-200"
      }`}
    >
      {message.type === "success" ? (
        <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
      ) : (
        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
      )}
      {message.text}
    </div>
  );
}

// ─── Tag supprimable ──────────────────────────────────────────────────────
function Tag({ label, sublabel, onDelete, deleting }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white border-2 border-gray-200 rounded-xl group hover:border-blue-300 transition-colors">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{label}</p>
        {sublabel && (
          <p className="text-xs text-gray-400 truncate">{sublabel}</p>
        )}
      </div>
      <button
        onClick={onDelete}
        disabled={deleting}
        className="p-1 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0 disabled:opacity-40"
      >
        {deleting ? (
          <Loader2 className="w-3 h-3 animate-spin text-red-400" />
        ) : (
          <Trash2 className="w-3 h-3 text-red-400" />
        )}
      </button>
    </div>
  );
}

// ─── Section avec titre ────────────────────────────────────────────────────
function Section({ icon: Icon, title, color, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div
        className="flex items-center gap-3 px-5 py-4 border-b border-gray-100"
        style={{ borderLeftWidth: 4, borderLeftColor: color }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// ─── Select enchaîné ──────────────────────────────────────────────────────
function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  loading,
}) {
  return (
    <div className="flex-1 min-w-0">
      <label className="block text-xs font-medium text-gray-500 mb-1">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={loading || !options.length}
          className="w-full px-3 py-2 pr-8 text-sm border-2 border-gray-200 rounded-xl
            focus:outline-none focus:border-blue-500 bg-white appearance-none
            disabled:bg-gray-50 disabled:text-gray-400"
        >
          <option value="">{loading ? "Chargement..." : placeholder}</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.nom}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────
export default function MonProfil() {
  const [affectations, setAffectations] = useState({
    niveaux_filieres: [],
    specialites: [],
    matieres: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [toast, setToast] = useState(null);

  // Options pour les selects
  const [allNiveaux, setAllNiveaux] = useState([]);
  const [allFilieres, setAllFilieres] = useState([]);
  const [allSpecialites, setAllSpecialites] = useState([]);
  const [allMatieres, setAllMatieres] = useState([]);

  // Valeurs sélectionnées dans les formulaires
  const [selNiveau, setSelNiveau] = useState("");
  const [selFiliere, setSelFiliere] = useState("");
  const [selSpecialite, setSelSpecialite] = useState("");
  const [selMatiere, setSelMatiere] = useState("");

  // Loading des selects dépendants
  const [loadingFil, setLoadingFil] = useState(false);
  const [loadingSpe, setLoadingSpe] = useState(false);
  const [loadingMat, setLoadingMat] = useState(false);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  // ── Chargement des affectations actuelles ─────────────────────────────
  const loadAffectations = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/enseignant/affectations/");
      setAffectations(res.data);
    } catch {
      showToast("error", "Erreur lors du chargement des affectations.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Chargement des référentiels complets ──────────────────────────────
  useEffect(() => {
    loadAffectations();
    // Charger tous les niveaux disponibles
    axiosInstance.get("/niveaux/").then((res) => {
      setAllNiveaux(
        Array.isArray(res.data) ? res.data : res.data.results || [],
      );
    });
  }, [loadAffectations]);

  // Filières selon niveau sélectionné
  useEffect(() => {
    if (!selNiveau) {
      setAllFilieres([]);
      setSelFiliere("");
      return;
    }
    setLoadingFil(true);
    axiosInstance
      .get("/filieres/")
      .then((res) => {
        setAllFilieres(
          Array.isArray(res.data) ? res.data : res.data.results || [],
        );
      })
      .finally(() => setLoadingFil(false));
    setSelFiliere("");
  }, [selNiveau]);

  // Spécialités selon filière sélectionnée
  useEffect(() => {
    if (!selFiliere) {
      setAllSpecialites([]);
      setSelSpecialite("");
      return;
    }
    setLoadingSpe(true);
    axiosInstance
      .get(`/specialites/?filiere=${selFiliere}`)
      .then((res) => {
        setAllSpecialites(
          Array.isArray(res.data) ? res.data : res.data.results || [],
        );
      })
      .finally(() => setLoadingSpe(false));
    setSelSpecialite("");
  }, [selFiliere]);

  // Matières selon niveau + filière + spécialité
  useEffect(() => {
    if (!selSpecialite || !selNiveau || !selFiliere) {
      setAllMatieres([]);
      setSelMatiere("");
      return;
    }
    setLoadingMat(true);
    // Récupère le nom pour l'appel API
    const niveauNom =
      allNiveaux.find((n) => String(n.id) === selNiveau)?.nom || "";
    const filiereNom =
      allFilieres.find((f) => String(f.id) === selFiliere)?.nom || "";
    const specialiteNom =
      allSpecialites.find((s) => String(s.id) === selSpecialite)?.nom || "";
    axiosInstance
      .get("/matieres/", {
        params: {
          niveau: niveauNom,
          filiere: filiereNom,
          specialite: specialiteNom,
        },
      })
      .then((res) => {
        setAllMatieres(
          Array.isArray(res.data) ? res.data : res.data.results || [],
        );
      })
      .finally(() => setLoadingMat(false));
    setSelMatiere("");
  }, [selSpecialite]);

  // ── Ajout ─────────────────────────────────────────────────────────────
  const handleAjouterNiveauFiliere = async () => {
    if (!selNiveau || !selFiliere) return;
    try {
      setSaving(true);
      await axiosInstance.post("/enseignant/affectations/niveau-filiere/", {
        niveau_id: parseInt(selNiveau),
        filiere_id: parseInt(selFiliere),
      });
      showToast("success", "Niveau/Filière ajouté avec succès.");
      setSelNiveau("");
      setSelFiliere("");
      await loadAffectations();
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.error || "Erreur lors de l'ajout.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAjouterSpecialite = async () => {
    if (!selSpecialite) return;
    try {
      setSaving(true);
      await axiosInstance.post("/enseignant/affectations/specialite/", {
        specialite_id: parseInt(selSpecialite),
      });
      showToast("success", "Spécialité ajoutée avec succès.");
      setSelSpecialite("");
      await loadAffectations();
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.error || "Erreur lors de l'ajout.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAjouterMatiere = async () => {
    if (!selMatiere) return;
    try {
      setSaving(true);
      await axiosInstance.post("/enseignant/affectations/matiere/", {
        matiere_id: parseInt(selMatiere),
      });
      showToast("success", "Matière ajoutée avec succès.");
      setSelMatiere("");
      await loadAffectations();
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.error || "Erreur lors de l'ajout.",
      );
    } finally {
      setSaving(false);
    }
  };

  // ── Suppression ───────────────────────────────────────────────────────
  const handleSupprimer = async (endpoint, id) => {
    try {
      setDeletingId(`${endpoint}-${id}`);
      await axiosInstance.delete(`/enseignant/affectations/${endpoint}/${id}/`);
      showToast("success", "Supprimé avec succès.");
      await loadAffectations();
    } catch {
      showToast("error", "Erreur lors de la suppression.");
    } finally {
      setDeletingId(null);
    }
  };

  // ── Rendu ─────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2
          className="w-10 h-10 animate-spin"
          style={{ color: colors.blue }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Titre */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Mes affectations
        </h2>
        <p className="text-sm text-gray-500">
          Gérez vos niveaux, filières, spécialités et matières d'enseignement.
        </p>
      </div>

      <Toast message={toast} />

      {/* ── Section Niveaux / Filières ─────────────────────────────────── */}
      <Section icon={Layers} title="Niveaux & Filières" color={colors.blue}>
        {/* Formulaire ajout */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SelectField
            label="Niveau"
            value={selNiveau}
            onChange={setSelNiveau}
            options={allNiveaux}
            placeholder="Choisir un niveau"
          />
          <SelectField
            label="Filière"
            value={selFiliere}
            onChange={setSelFiliere}
            options={allFilieres}
            placeholder={
              selNiveau
                ? "Choisir une filière"
                : "— Choisir d'abord un niveau —"
            }
            loading={loadingFil}
          />
          <div className="flex items-end">
            <button
              onClick={handleAjouterNiveauFiliere}
              disabled={!selNiveau || !selFiliere || saving}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium
                disabled:opacity-40 hover:opacity-90 transition-opacity"
              style={{
                background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
              }}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              Ajouter
            </button>
          </div>
        </div>

        {/* Liste */}
        {affectations.niveaux_filieres.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucune affectation niveau/filière.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {affectations.niveaux_filieres.map((nf) => (
              <Tag
                key={nf.id}
                label={nf.niveau.nom}
                sublabel={nf.filiere.nom}
                onDelete={() => handleSupprimer("niveau-filiere", nf.id)}
                deleting={deletingId === `niveau-filiere-${nf.id}`}
              />
            ))}
          </div>
        )}
      </Section>

      {/* ── Section Spécialités ────────────────────────────────────────── */}
      <Section icon={GitBranch} title="Spécialités" color={colors.yellow}>
        {/* Formulaire ajout */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <SelectField
            label="Niveau"
            value={selNiveau}
            onChange={(v) => {
              setSelNiveau(v);
              setSelSpecialite("");
            }}
            options={allNiveaux}
            placeholder="Choisir un niveau"
          />
          <SelectField
            label="Filière"
            value={selFiliere}
            onChange={(v) => {
              setSelFiliere(v);
              setSelSpecialite("");
            }}
            options={allFilieres}
            placeholder={
              selNiveau ? "Choisir une filière" : "— Niveau d'abord —"
            }
            loading={loadingFil}
          />
          <SelectField
            label="Spécialité"
            value={selSpecialite}
            onChange={setSelSpecialite}
            options={allSpecialites}
            placeholder={selFiliere ? "Choisir" : "— Filière d'abord —"}
            loading={loadingSpe}
          />
          <div className="flex items-end">
            <button
              onClick={handleAjouterSpecialite}
              disabled={!selSpecialite || saving}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium
                disabled:opacity-40 hover:opacity-90 transition-opacity"
              style={{
                background: `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`,
              }}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              Ajouter
            </button>
          </div>
        </div>

        {/* Liste */}
        {affectations.specialites.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucune spécialité assignée.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {affectations.specialites.map((sp) => (
              <Tag
                key={sp.id}
                label={sp.specialite.nom}
                sublabel={sp.specialite.filiere_nom}
                onDelete={() => handleSupprimer("specialite", sp.id)}
                deleting={deletingId === `specialite-${sp.id}`}
              />
            ))}
          </div>
        )}
      </Section>

      {/* ── Section Matières ───────────────────────────────────────────── */}
      <Section icon={Library} title="Matières" color="#7C3AED">
        {/* Formulaire ajout */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4 flex-wrap">
          <SelectField
            label="Niveau"
            value={selNiveau}
            onChange={(v) => {
              setSelNiveau(v);
              setSelSpecialite("");
              setSelMatiere("");
            }}
            options={allNiveaux}
            placeholder="Niveau"
          />
          <SelectField
            label="Filière"
            value={selFiliere}
            onChange={(v) => {
              setSelFiliere(v);
              setSelSpecialite("");
              setSelMatiere("");
            }}
            options={allFilieres}
            placeholder={selNiveau ? "Filière" : "— Niveau —"}
            loading={loadingFil}
          />
          <SelectField
            label="Spécialité"
            value={selSpecialite}
            onChange={(v) => {
              setSelSpecialite(v);
              setSelMatiere("");
            }}
            options={allSpecialites}
            placeholder={selFiliere ? "Spécialité" : "— Filière —"}
            loading={loadingSpe}
          />
          <SelectField
            label="Matière"
            value={selMatiere}
            onChange={setSelMatiere}
            options={allMatieres}
            placeholder={selSpecialite ? "Matière" : "— Spécialité —"}
            loading={loadingMat}
          />
          <div className="flex items-end">
            <button
              onClick={handleAjouterMatiere}
              disabled={!selMatiere || saving}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium
                disabled:opacity-40 hover:opacity-90 transition-opacity"
              style={{
                background: "linear-gradient(135deg, #7C3AED, #1E40AF)",
              }}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              Ajouter
            </button>
          </div>
        </div>

        {/* Liste */}
        {affectations.matieres.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            Aucune matière assignée.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {affectations.matieres.map((em) => (
              <Tag
                key={em.id}
                label={em.matiere.nom}
                sublabel={`${em.matiere.niveau_nom} — ${em.matiere.filiere_nom} — Coeff. ${em.matiere.coefficient}`}
                onDelete={() => handleSupprimer("matiere", em.id)}
                deleting={deletingId === `matiere-${em.id}`}
              />
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
