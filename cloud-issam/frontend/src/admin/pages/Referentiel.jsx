import React, { useState, useEffect, useCallback } from "react";
import {
  Layers,
  BookOpen,
  GitBranch,
  Library,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Search,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../../utils/intercepteur";
import Loader from "../shared/Loader";
import EmptyState from "../shared/EmptyState";
import SearchBar from "../shared/SearchBar";

// ─── Config ────────────────────────────────────────────────────────────────

const TABS = [
  { key: "niveaux", label: "Niveaux", icon: Layers, endpoint: "/niveaux/" },
  {
    key: "filieres",
    label: "Filières",
    icon: BookOpen,
    endpoint: "/filieres/",
  },
  {
    key: "specialites",
    label: "Spécialités",
    icon: GitBranch,
    endpoint: "/specialites/",
  },
  { key: "matieres", label: "Matières", icon: Library, endpoint: "/matieres/" },
];

const FIELDS = {
  niveaux: [
    { key: "nom", label: "Nom", type: "text", required: true },
    { key: "ordre", label: "Ordre", type: "number", required: false },
    { key: "description", label: "Description", type: "text", required: false },
  ],
  filieres: [
    { key: "nom", label: "Nom", type: "text", required: true },
    { key: "code", label: "Code", type: "text", required: false },
    { key: "description", label: "Description", type: "text", required: false },
  ],
  specialites: [
    { key: "nom", label: "Nom", type: "text", required: true },
    {
      key: "filiere",
      label: "Filière",
      type: "select",
      required: true,
      optionsKey: "filieres",
    },
    { key: "description", label: "Description", type: "text", required: false },
  ],
  matieres: [
    { key: "nom", label: "Nom", type: "text", required: true },
    { key: "code", label: "Code", type: "text", required: false },
    {
      key: "coefficient",
      label: "Crédits",
      type: "number",
      required: true,
      step: "0.5",
    },
    {
      key: "niveau",
      label: "Niveau",
      type: "select",
      required: true,
      optionsKey: "niveaux",
    },
    {
      key: "filiere",
      label: "Filière",
      type: "select",
      required: true,
      optionsKey: "filieres",
    },
    { key: "description", label: "Description", type: "text", required: false },
  ],
};

const COLUMNS = {
  niveaux: [
    { key: "nom", label: "Nom" },
    { key: "ordre", label: "Ordre" },
    { key: "description", label: "Description" },
  ],
  filieres: [
    { key: "nom", label: "Nom" },
    { key: "code", label: "Code" },
    { key: "description", label: "Description" },
  ],
  specialites: [
    { key: "nom", label: "Nom" },
    { key: "filiere_nom", label: "Filière" },
    { key: "description", label: "Description" },
  ],
  matieres: [
    { key: "nom", label: "Nom" },
    { key: "code", label: "Code" },
    { key: "coefficient", label: "crédits." },
    { key: "niveau_nom", label: "Niveau" },
    { key: "filiere_nom", label: "Filière" },
  ],
};

const STATS_CONFIG = {
  niveaux: { color: "from-blue-500 to-blue-600", label: "niveaux" },
  filieres: { color: "from-yellow-500 to-yellow-600", label: "filières" },
  specialites: { color: "from-purple-500 to-purple-600", label: "spécialités" },
  matieres: { color: "from-green-500 to-green-600", label: "matières" },
};

// ─── Formulaire ────────────────────────────────────────────────────────────

function Form({ tabKey, fields, options, initial, onSave, onCancel, saving }) {
  const empty = fields.reduce((acc, f) => ({ ...acc, [f.key]: "" }), {});
  const [form, setForm] = useState(initial || empty);
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: null }));
  };

  const handleSave = () => {
    const newErrors = {};
    fields.forEach((f) => {
      if (f.required && !form[f.key]) newErrors[f.key] = "Ce champ est requis.";
    });
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    onSave(form);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-blue-200 dark:border-blue-800 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {initial ? "Modifier" : "Ajouter"} un enregistrement
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {f.label}
              {f.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {f.type === "select" ? (
              <select
                value={form[f.key] || ""}
                onChange={(e) => set(f.key, e.target.value)}
                className={`w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none bg-white dark:bg-gray-700
                  dark:text-white focus:border-blue-500
                  ${errors[f.key] ? "border-red-400" : "border-gray-200 dark:border-gray-600"}`}
              >
                <option value="">— Choisir —</option>
                {(options[f.optionsKey] || []).map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.nom}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={f.type}
                value={form[f.key] || ""}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder={f.label}
                step={f.step}
                className={`w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none
                  dark:bg-gray-700 dark:text-white focus:border-blue-500
                  ${errors[f.key] ? "border-red-400" : "border-gray-200 dark:border-gray-600"}`}
              />
            )}
            {errors[f.key] && (
              <p className="text-xs text-red-500 mt-1">{errors[f.key]}</p>
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-3 mt-5 justify-end">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
        >
          <X className="w-4 h-4" /> Annuler
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50 hover:opacity-90 transition-opacity"
          style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Check className="w-4 h-4" />
          )}
          Enregistrer
        </button>
      </div>
    </div>
  );
}

// ─── Tableau ────────────────────────────────────────────────────────────────

function DataTable({ tabKey, data, onEdit, onDelete }) {
  const columns = COLUMNS[tabKey];

  if (!data.length) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 w-10">
                #
              </th>
              {columns.map((col) => (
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
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-3 text-gray-700 dark:text-gray-300 max-w-xs"
                  >
                    <span className="truncate block">
                      {col.key === "coefficient"
                        ? Number(row[col.key]).toFixed(2)
                        : (row[col.key] ?? "—")}
                    </span>
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(row)}
                      className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors group"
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
        Supprimer <strong>"{row.nom}"</strong> ? Cette action est irréversible
        et peut échouer si des données y sont liées.
      </p>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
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

export default function Referentiel() {
  const [activeTab, setActiveTab] = useState("niveaux");
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);

  // Cache partagé pour les selects (niveaux + filières)
  const [options, setOptions] = useState({ niveaux: [], filieres: [] });

  const tab = TABS.find((t) => t.key === activeTab);

  // ── Chargement ────────────────────────────────────────────────────────────
  const load = useCallback(async () => {
    try {
      setLoading(true);
      setShowForm(false);
      setEditRow(null);
      setConfirmDel(null);
      setSearch("");

      const res = await axiosInstance.get(tab.endpoint);
      const list = Array.isArray(res.data)
        ? res.data
        : res.data.results || res.data[activeTab] || [];

      setData(list);
      setFiltered(list);

      // Met à jour le cache pour niveaux/filieres (utilisés dans les selects)
      if (activeTab === "niveaux" || activeTab === "filieres") {
        setOptions((prev) => ({ ...prev, [activeTab]: list }));
      }
    } catch {
      toast.error("Erreur lors du chargement.", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  }, [activeTab, tab]);

  // Charge aussi niveaux et filieres au montage pour les selects
  useEffect(() => {
    const preloadSelects = async () => {
      try {
        const [nRes, fRes] = await Promise.all([
          axiosInstance.get("/niveaux/"),
          axiosInstance.get("/filieres/"),
        ]);
        const niveaux = Array.isArray(nRes.data)
          ? nRes.data
          : nRes.data.results || [];
        const filieres = Array.isArray(fRes.data)
          ? fRes.data
          : fRes.data.results || [];
        setOptions({ niveaux, filieres });
      } catch {
        /* silencieux */
      }
    };
    preloadSelects();
  }, []);

  useEffect(() => {
    load();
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
          r.code?.toLowerCase().includes(q) ||
          r.filiere_nom?.toLowerCase().includes(q) ||
          r.niveau_nom?.toLowerCase().includes(q),
      ),
    );
  };

  // ── CRUD ──────────────────────────────────────────────────────────────────
  const handleCreate = async (form) => {
    try {
      setSaving(true);
      await axiosInstance.post(tab.endpoint, form);
      toast.success("✅ Créé avec succès !", {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.nom?.[0] ||
        "Erreur lors de la création.";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 4000 });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (form) => {
    try {
      setSaving(true);
      await axiosInstance.put(`${tab.endpoint}${editRow.id}/`, form);
      toast.success("✅ Modifié avec succès !", {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Erreur lors de la modification.";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 4000 });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setSaving(true);
      await axiosInstance.delete(`${tab.endpoint}${confirmDel.id}/`);
      toast.success(`✅ "${confirmDel.nom}" supprimé.`, {
        position: "top-right",
        autoClose: 3000,
      });
      await load();
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        "Impossible de supprimer (élément utilisé ailleurs).";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 5000 });
      setConfirmDel(null);
    } finally {
      setSaving(false);
    }
  };

  const getInitialForEdit = (row) => {
    const init = { ...row };
    // Les selects attendent des IDs
    if (activeTab === "specialites") init.filiere = row.filiere;
    if (activeTab === "matieres") {
      init.niveau = row.niveau;
      init.filiere = row.filiere;
    }
    return init;
  };

  const stats = STATS_CONFIG[activeTab];

  // ── Rendu ─────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Référentiel académique
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérer les niveaux, filières, spécialités et matières
          </p>
        </div>
        <button
          onClick={() => {
            setEditRow(null);
            setShowForm(true);
            setConfirmDel(null);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium hover:opacity-90 transition-opacity shadow-lg"
          style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
        >
          <Plus className="w-5 h-5" />
          Ajouter
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`bg-gradient-to-br ${STATS_CONFIG[t.key].color} rounded-xl p-4 text-white text-left transition-transform hover:scale-105
              ${activeTab === t.key ? "ring-4 ring-white/40 shadow-xl scale-105" : "opacity-80"}`}
          >
            <t.icon className="w-5 h-5 mb-2 opacity-80" />
            <p className="text-xs opacity-80 capitalize">
              {STATS_CONFIG[t.key].label}
            </p>
            <p className="text-2xl font-bold">
              {activeTab === t.key ? filtered.length : "—"}
            </p>
          </button>
        ))}
      </div>

      {/* Onglets */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                  active
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
                {active && <ChevronRight className="w-3 h-3" />}
              </button>
            );
          })}
        </div>

        {/* Corps de l'onglet */}
        <div className="p-6 space-y-4">
          {/* Formulaire création / édition */}
          {(showForm || editRow) && (
            <Form
              tabKey={activeTab}
              fields={FIELDS[activeTab]}
              options={options}
              initial={editRow ? getInitialForEdit(editRow) : null}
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

          {/* Barre de recherche */}
          <SearchBar
            value={search}
            onChange={handleSearch}
            onClear={() => handleSearch("")}
            placeholder={`Rechercher dans les ${stats.label}...`}
          />

          {/* Contenu */}
          {loading ? (
            <Loader text={`Chargement des ${stats.label}...`} />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={tab.icon}
              title={`Aucun(e) ${stats.label.slice(0, -1)} trouvé(e)`}
              description={
                search
                  ? `Aucun résultat pour "${search}".`
                  : `Commencez par ajouter un(e) ${stats.label.slice(0, -1)}.`
              }
            />
          ) : (
            <DataTable
              tabKey={activeTab}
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
