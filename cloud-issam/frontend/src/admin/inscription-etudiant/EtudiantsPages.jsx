import React, { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Search,
  Loader2,
  ChevronRight,
  GraduationCap,
  UserPlus,
  Users,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../../utils/intercepteur";
import Loader from "../shared/Loader";
import EmptyState from "../shared/EmptyState";
import SearchBar from "../shared/SearchBar";

// ─── Champs du formulaire étudiant ────────────────────────────────────────
const FIELDS = [
  {
    key: "matricule",
    label: "Matricule",
    type: "text",
    required: true,
    col: 1,
  },
  { key: "nom", label: "Nom", type: "text", required: true, col: 1 },
  { key: "prenom", label: "Prénom", type: "text", required: true, col: 1 },
  { key: "email", label: "Email", type: "email", required: true, col: 1 },
  {
    key: "telephone",
    label: "Téléphone",
    type: "text",
    required: false,
    col: 1,
  },
  {
    key: "date_naissance",
    label: "Date naissance",
    type: "date",
    required: false,
    col: 1,
  },
  {
    key: "lieu_naissance",
    label: "Lieu naissance",
    type: "text",
    required: false,
    col: 1,
  },
  {
    key: "niveau",
    label: "Niveau",
    type: "select",
    required: true,
    col: 2,
    optionsKey: "niveaux",
  },
  {
    key: "filiere",
    label: "Filière",
    type: "select",
    required: true,
    col: 2,
    optionsKey: "filieres",
  },
  {
    key: "specialite",
    label: "Spécialité",
    type: "select",
    required: true,
    col: 2,
    optionsKey: "specialites",
  },
];

const COLUMNS = [
  { key: "matricule", label: "Matricule" },
  { key: "nom", label: "Nom" },
  { key: "prenom", label: "Prénom" },
  { key: "email", label: "Email" },
  { key: "niveau_nom", label: "Niveau" },
  { key: "filiere_nom", label: "Filière" },
  { key: "specialite_nom", label: "Spécialité" },
];

// ─── Formulaire ────────────────────────────────────────────────────────────
function Form({ initial, options, onSave, onCancel, saving }) {
  const empty = FIELDS.reduce((acc, f) => ({ ...acc, [f.key]: "" }), {});
  const [form, setForm] = useState(initial || empty);
  const [errors, setErrors] = useState({});

  // Filières filtrées selon niveau sélectionné
  const [filieres, setFilieres] = useState([]);
  const [specialites, setSpecialites] = useState([]);
  const [loadingFil, setLoadingFil] = useState(false);
  const [loadingSpe, setLoadingSpe] = useState(false);

  // Charger filières quand niveau change
  useEffect(() => {
    if (!form.niveau) {
      setFilieres([]);
      setForm((f) => ({ ...f, filiere: "", specialite: "" }));
      return;
    }
    setLoadingFil(true);
    axiosInstance
      .get(`/filieres/`)
      .then((res) => {
        setFilieres(
          Array.isArray(res.data) ? res.data : res.data.results || [],
        );
      })
      .finally(() => setLoadingFil(false));
    setForm((f) => ({ ...f, filiere: "", specialite: "" }));
  }, [form.niveau]);

  // Charger spécialités quand filière change
  useEffect(() => {
    if (!form.filiere) {
      setSpecialites([]);
      setForm((f) => ({ ...f, specialite: "" }));
      return;
    }
    setLoadingSpe(true);
    axiosInstance
      .get(`/specialites/?filiere=${form.filiere}`)
      .then((res) => {
        setSpecialites(
          Array.isArray(res.data) ? res.data : res.data.results || [],
        );
      })
      .finally(() => setLoadingSpe(false));
    setForm((f) => ({ ...f, specialite: "" }));
  }, [form.filiere]);

  const set = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: null }));
  };

  const handleSave = () => {
    const newErrors = {};
    FIELDS.forEach((f) => {
      if (f.required && !form[f.key]) newErrors[f.key] = "Requis";
    });
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    onSave(form);
  };

  const getOptions = (field) => {
    if (field.key === "filiere") return filieres;
    if (field.key === "specialite") return specialites;
    return options[field.optionsKey] || [];
  };

  const isLoading = (field) => {
    if (field.key === "filiere") return loadingFil;
    if (field.key === "specialite") return loadingSpe;
    return false;
  };

  const isDisabled = (field) => {
    if (field.key === "filiere") return !form.niveau || loadingFil;
    if (field.key === "specialite") return !form.filiere || loadingSpe;
    return false;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-blue-200 dark:border-blue-800 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
        <UserPlus className="w-5 h-5" style={{ color: "#1E40AF" }} />
        {initial ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Colonne 1 — Infos personnelles */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            Informations personnelles
          </p>
          <div className="space-y-3">
            {FIELDS.filter((f) => f.col === 1).map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {f.label}
                  {f.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                  type={f.type}
                  value={form[f.key] || ""}
                  onChange={(e) => set(f.key, e.target.value)}
                  placeholder={f.label}
                  className={`w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none
                    dark:bg-gray-700 dark:text-white focus:border-blue-500
                    ${errors[f.key] ? "border-red-400" : "border-gray-200 dark:border-gray-600"}`}
                />
                {errors[f.key] && (
                  <p className="text-xs text-red-500 mt-1">{errors[f.key]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Colonne 2 — Affectation académique */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            Affectation académique
          </p>
          <div className="space-y-3">
            {FIELDS.filter((f) => f.col === 2).map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {f.label}
                  {f.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <div className="relative">
                  <select
                    value={form[f.key] || ""}
                    onChange={(e) => set(f.key, e.target.value)}
                    disabled={isDisabled(f)}
                    className={`w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none
                      dark:bg-gray-700 dark:text-white focus:border-blue-500
                      disabled:bg-gray-50 disabled:text-gray-400 dark:disabled:bg-gray-900
                      ${errors[f.key] ? "border-red-400" : "border-gray-200 dark:border-gray-600"}`}
                  >
                    <option value="">
                      {isLoading(f)
                        ? "Chargement..."
                        : f.key === "filiere" && !form.niveau
                          ? "— Choisir d'abord un niveau —"
                          : f.key === "specialite" && !form.filiere
                            ? "— Choisir d'abord une filière —"
                            : `Choisir ${f.label.toLowerCase()}`}
                    </option>
                    {getOptions(f).map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.nom}
                      </option>
                    ))}
                  </select>
                  {isLoading(f) && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-blue-500" />
                  )}
                </div>
                {errors[f.key] && (
                  <p className="text-xs text-red-500 mt-1">{errors[f.key]}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-6 justify-end border-t border-gray-100 pt-4">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-gray-300
            text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium"
        >
          <X className="w-4 h-4" /> Annuler
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 rounded-lg text-white text-sm font-medium
            disabled:opacity-50 hover:opacity-90 transition-opacity shadow-md"
          style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Check className="w-4 h-4" />
          )}
          {initial ? "Modifier" : "Enregistrer"}
        </button>
      </div>
    </div>
  );
}

// ─── Tableau ────────────────────────────────────────────────────────────────
function DataTable({ data, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 w-10">
                #
              </th>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
                >
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {data.map((row, i) => (
              <tr
                key={row.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="px-4 py-3 text-gray-400 text-xs">{i + 1}</td>
                {COLUMNS.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-xs"
                  >
                    <span className="truncate block">
                      {row[col.key] ?? "—"}
                    </span>
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(row)}
                      className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                      title="Modifier"
                    >
                      <Pencil className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </button>
                    <button
                      onClick={() => onDelete(row)}
                      className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Confirmation suppression ──────────────────────────────────────────────
function ConfirmDelete({ row, onConfirm, onCancel, saving }) {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <p className="text-sm text-red-700 dark:text-red-400">
        Supprimer{" "}
        <strong>
          {row.prenom} {row.nom}
        </strong>{" "}
        ({row.matricule}) ? Action irréversible.
      </p>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50"
        >
          Annuler
        </button>
        <button
          onClick={onConfirm}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <Trash2 className="w-3 h-3" />
          )}
          Confirmer
        </button>
      </div>
    </div>
  );
}

// ─── Page principale ───────────────────────────────────────────────────────
export default function EtudiantsPage() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  // Options pour les selects
  const [options, setOptions] = useState({
    niveaux: [],
    filieres: [],
    specialites: [],
  });

  // ── Chargement ────────────────────────────────────────────────────────────
  const load = useCallback(async () => {
    try {
      setLoading(true);
      setShowForm(false);
      setEditRow(null);
      setConfirmDel(null);
      setSearch("");
      const res = await axiosInstance.get("/etudiants/");
      const list = Array.isArray(res.data) ? res.data : res.data.results || [];
      setData(list);
      setFiltered(list);
    } catch {
      toast.error("Erreur lors du chargement des étudiants.", {
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    // Précharger les niveaux
    axiosInstance.get("/niveaux/").then((res) => {
      const niveaux = Array.isArray(res.data)
        ? res.data
        : res.data.results || [];
      setOptions((prev) => ({ ...prev, niveaux }));
    });
  }, [load]);

  // ── Recherche ─────────────────────────────────────────────────────────────
  const handleSearch = (value) => {
    setSearch(value);
    if (!value) {
      setFiltered(data);
      return;
    }
    const q = value.toLowerCase();
    setFiltered(
      data.filter(
        (r) =>
          r.nom?.toLowerCase().includes(q) ||
          r.prenom?.toLowerCase().includes(q) ||
          r.matricule?.toLowerCase().includes(q) ||
          r.email?.toLowerCase().includes(q) ||
          r.niveau_nom?.toLowerCase().includes(q) ||
          r.filiere_nom?.toLowerCase().includes(q) ||
          r.specialite_nom?.toLowerCase().includes(q),
      ),
    );
  };

  // ── CRUD ──────────────────────────────────────────────────────────────────
  const handleCreate = async (form) => {
    try {
      setSaving(true);
      await axiosInstance.post("/etudiants/", form);
      toast.success("✅ Étudiant enregistré avec succès !", {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.matricule?.[0] ||
        err.response?.data?.email?.[0] ||
        err.response?.data?.detail ||
        "Erreur lors de l'enregistrement.";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 5000 });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (form) => {
    try {
      setSaving(true);
      await axiosInstance.put(`/etudiants/${editRow.id}/`, form);
      toast.success("✅ Étudiant modifié avec succès !", {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Erreur lors de la modification.";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 5000 });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setSaving(true);
      await axiosInstance.delete(`/etudiants/${confirmDel.id}/`);
      toast.success(`✅ Étudiant supprimé.`, {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch {
      toast.error("❌ Impossible de supprimer cet étudiant.", {
        position: "top-right",
        autoClose: 5000,
      });
      setConfirmDel(null);
    } finally {
      setSaving(false);
    }
  };

  // Prépare les valeurs initiales pour l'édition
  const getInitialForEdit = (row) => ({
    ...row,
    niveau: row.niveau,
    filiere: row.filiere,
    specialite: row.specialite,
  });

  // Stats
  const total = data.length;
  const parNiveau = [...new Set(data.map((e) => e.niveau_nom))].length;
  const parFiliere = [...new Set(data.map((e) => e.filiere_nom))].length;

  // ── Rendu ─────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Gestion des étudiants
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {total} étudiant{total > 1 ? "s" : ""} enregistré
            {total > 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => {
            setEditRow(null);
            setShowForm(true);
            setConfirmDel(null);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium
            hover:opacity-90 transition-opacity shadow-lg"
          style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
        >
          <Plus className="w-5 h-5" />
          Ajouter un étudiant
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-4 text-white">
          <Users className="w-5 h-5 mb-2 opacity-80" />
          <p className="text-blue-100 text-sm mb-1">Total étudiants</p>
          <p className="text-3xl font-bold">{total}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-4 text-white">
          <GraduationCap className="w-5 h-5 mb-2 opacity-80" />
          <p className="text-yellow-100 text-sm mb-1">Niveaux couverts</p>
          <p className="text-3xl font-bold">{parNiveau}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-4 text-white">
          <ChevronRight className="w-5 h-5 mb-2 opacity-80" />
          <p className="text-purple-100 text-sm mb-1">Filières couvertes</p>
          <p className="text-3xl font-bold">{parFiliere}</p>
        </div>
      </div>

      {/* Corps */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 space-y-4">
          {/* Formulaire */}
          {(showForm || editRow) && (
            <Form
              initial={editRow ? getInitialForEdit(editRow) : null}
              options={options}
              onSave={editRow ? handleEdit : handleCreate}
              onCancel={() => {
                setShowForm(false);
                setEditRow(null);
              }}
              saving={saving}
            />
          )}

          {/* Confirmation suppression */}
          {confirmDel && (
            <ConfirmDelete
              row={confirmDel}
              onConfirm={handleDelete}
              onCancel={() => setConfirmDel(null)}
              saving={saving}
            />
          )}

          {/* Recherche */}
          <SearchBar
            value={search}
            onChange={handleSearch}
            onClear={() => handleSearch("")}
            placeholder="Rechercher par nom, matricule, email, filière..."
          />

          <p className="text-xs text-gray-500">
            {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
            {search && ` pour "${search}"`}
          </p>

          {/* Tableau */}
          {loading ? (
            <Loader text="Chargement des étudiants..." />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={GraduationCap}
              title="Aucun étudiant trouvé"
              description={
                search
                  ? `Aucun résultat pour "${search}".`
                  : "Commencez par ajouter un étudiant."
              }
            />
          ) : (
            <DataTable
              data={filtered}
              onEdit={(row) => {
                setEditRow(row);
                setShowForm(false);
                setConfirmDel(null);
              }}
              onDelete={(row) => {
                setConfirmDel(row);
                setEditRow(null);
                setShowForm(false);
              }}
            />
          )}
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}
