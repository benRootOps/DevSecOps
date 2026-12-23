import React, { useState, useEffect, useCallback } from "react";
import {
  CalendarDays,
  Plus,
  Trash2,
  X,
  Check,
  Loader2,
  Clock,
  MapPin,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../../utils/intercepteur";
import Loader from "../shared/Loader";
import EmptyState from "../shared/EmptyState";

const JOURS = [
  { key: "LUN", label: "Lundi" },
  { key: "MAR", label: "Mardi" },
  { key: "MER", label: "Mercredi" },
  { key: "JEU", label: "Jeudi" },
  { key: "VEN", label: "Vendredi" },
  { key: "SAM", label: "Samedi" },
];

const emptyForm = {
  niveau: "",
  filiere: "",
  specialite: "",
  matiere: "",
  enseignant: "",
  jour: "LUN",
  heure_debut: "",
  heure_fin: "",
  salle: "",
};

// ─── Formulaire de création ─────────────────────────────────────────────────
function FormulaireCreneau({ options, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: null }));
  };

  const specialitesFiltrees = options.specialites.filter(
    (s) => !form.filiere || String(s.filiere) === String(form.filiere),
  );
  const matieresFiltrees = options.matieres.filter(
    (m) =>
      (!form.niveau || String(m.niveau) === String(form.niveau)) &&
      (!form.filiere || String(m.filiere) === String(form.filiere)),
  );

  const handleSave = () => {
    const required = [
      "niveau",
      "filiere",
      "specialite",
      "matiere",
      "enseignant",
      "jour",
      "heure_debut",
      "heure_fin",
    ];
    const newErrors = {};
    required.forEach((k) => {
      if (!form[k]) newErrors[k] = "Requis";
    });
    if (form.heure_debut && form.heure_fin && form.heure_fin <= form.heure_debut) {
      newErrors.heure_fin = "Doit être après l'heure de début";
    }
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    onSave(form);
  };

  const selectClass = (key) =>
    `w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none bg-white dark:bg-gray-700 dark:text-white focus:border-blue-500 ${
      errors[key] ? "border-red-400" : "border-gray-200 dark:border-gray-600"
    }`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-blue-200 dark:border-blue-800 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Ajouter un créneau
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Niveau <span className="text-red-500">*</span>
          </label>
          <select
            value={form.niveau}
            onChange={(e) => set("niveau", e.target.value)}
            className={selectClass("niveau")}
          >
            <option value="">— Choisir —</option>
            {options.niveaux.map((n) => (
              <option key={n.id} value={n.id}>{n.nom}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filière <span className="text-red-500">*</span>
          </label>
          <select
            value={form.filiere}
            onChange={(e) => {
              set("filiere", e.target.value);
              set("specialite", "");
              set("matiere", "");
            }}
            className={selectClass("filiere")}
          >
            <option value="">— Choisir —</option>
            {options.filieres.map((f) => (
              <option key={f.id} value={f.id}>{f.nom}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Spécialité <span className="text-red-500">*</span>
          </label>
          <select
            value={form.specialite}
            onChange={(e) => set("specialite", e.target.value)}
            disabled={!form.filiere}
            className={selectClass("specialite")}
          >
            <option value="">— Choisir —</option>
            {specialitesFiltrees.map((s) => (
              <option key={s.id} value={s.id}>{s.nom}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Matière <span className="text-red-500">*</span>
          </label>
          <select
            value={form.matiere}
            onChange={(e) => set("matiere", e.target.value)}
            disabled={!form.niveau || !form.filiere}
            className={selectClass("matiere")}
          >
            <option value="">— Choisir —</option>
            {matieresFiltrees.map((m) => (
              <option key={m.id} value={m.id}>{m.nom}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Enseignant <span className="text-red-500">*</span>
          </label>
          <select
            value={form.enseignant}
            onChange={(e) => set("enseignant", e.target.value)}
            className={selectClass("enseignant")}
          >
            <option value="">— Choisir —</option>
            {options.enseignants.map((e) => (
              <option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Jour <span className="text-red-500">*</span>
          </label>
          <select
            value={form.jour}
            onChange={(e) => set("jour", e.target.value)}
            className={selectClass("jour")}
          >
            {JOURS.map((j) => (
              <option key={j.key} value={j.key}>{j.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Heure début <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            value={form.heure_debut}
            onChange={(e) => set("heure_debut", e.target.value)}
            className={selectClass("heure_debut")}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Heure fin <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            value={form.heure_fin}
            onChange={(e) => set("heure_fin", e.target.value)}
            className={selectClass("heure_fin")}
          />
          {errors.heure_fin && (
            <p className="text-xs text-red-500 mt-1">{errors.heure_fin}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Salle
          </label>
          <input
            type="text"
            value={form.salle}
            onChange={(e) => set("salle", e.target.value)}
            placeholder="Ex: Salle B12"
            className={selectClass("salle")}
          />
        </div>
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
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          Créer le créneau
        </button>
      </div>
    </div>
  );
}

// ─── Grille hebdomadaire ────────────────────────────────────────────────────
function GrillePlanning({ creneaux, onDelete }) {
  if (!creneaux.length) return null;

  return (
    <div className="space-y-4">
      {JOURS.map((jour) => {
        const creneauxJour = creneaux
          .filter((c) => c.jour === jour.key)
          .sort((a, b) => a.heure_debut.localeCompare(b.heure_debut));

        if (!creneauxJour.length) return null;

        return (
          <div key={jour.key} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div
              className="px-4 py-2 text-white font-semibold text-sm"
              style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
            >
              {jour.label}
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {creneauxJour.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 w-28 flex-shrink-0">
                      <Clock className="w-4 h-4 text-blue-600" />
                      {c.heure_debut.slice(0, 5)}–{c.heure_fin.slice(0, 5)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{c.matiere_nom}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {c.niveau_nom} · {c.filiere_nom} · {c.specialite_nom} — {c.enseignant_nom}
                        {c.salle && (
                          <span className="ml-2 inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {c.salle}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(c)}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex-shrink-0"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page principale ─────────────────────────────────────────────────────────
export default function PlanningPage() {
  const [creneaux, setCreneaux] = useState([]);
  const [options, setOptions] = useState({
    niveaux: [], filieres: [], specialites: [], matieres: [], enseignants: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const annee = localStorage.getItem("annee_academique") || "2024-2025";

  const loadAll = useCallback(async () => {
    try {
      setLoading(true);
      const [nRes, fRes, sRes, mRes, eRes, pRes] = await Promise.all([
        axiosInstance.get("/niveaux/"),
        axiosInstance.get("/filieres/"),
        axiosInstance.get("/specialites/"),
        axiosInstance.get("/matieres/"),
        axiosInstance.get("/admin/enseignants/"),
        axiosInstance.get("/planning/", { params: { annee_academique: annee } }),
      ]);

      const extract = (res, key) =>
        Array.isArray(res.data) ? res.data : res.data.results || res.data[key] || [];

      setOptions({
        niveaux: extract(nRes, "niveaux"),
        filieres: extract(fRes, "filieres"),
        specialites: extract(sRes, "specialites"),
        matieres: extract(mRes, "matieres"),
        enseignants: extract(eRes, "enseignants"),
      });
      setCreneaux(pRes.data.creneaux || []);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors du chargement du planning.", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  }, [annee]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleCreer = async (form) => {
    try {
      setSaving(true);
      await axiosInstance.post("/planning/creer/", { ...form, annee_academique: annee });
      toast.success("✅ Créneau créé.", { position: "top-right", autoClose: 3000 });
      setShowForm(false);
      await loadAll();
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de la création.";
      toast.error(`❌ ${msg}`, { position: "top-right", autoClose: 4000 });
    } finally {
      setSaving(false);
    }
  };

  const handleSupprimer = async (creneau) => {
    if (!window.confirm(`Supprimer le créneau "${creneau.matiere_nom}" (${creneau.jour_label}) ?`)) return;
    try {
      setSaving(true);
      await axiosInstance.delete(`/planning/${creneau.id}/supprimer/`);
      toast.success("✅ Créneau supprimé.", { position: "top-right", autoClose: 3000 });
      await loadAll();
    } catch (err) {
      toast.error("❌ Erreur lors de la suppression.", { position: "top-right" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Planning — Emploi du temps
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Année académique : {annee}
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium hover:opacity-90 transition-opacity shadow-lg"
          style={{ background: "linear-gradient(135deg, #1E40AF, #FDB913)" }}
        >
          <Plus className="w-5 h-5" />
          Ajouter un créneau
        </button>
      </div>

      {showForm && (
        <FormulaireCreneau
          options={options}
          onSave={handleCreer}
          onCancel={() => setShowForm(false)}
          saving={saving}
        />
      )}

      {loading ? (
        <Loader text="Chargement du planning..." />
      ) : creneaux.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="Aucun créneau défini"
          description="Commencez par ajouter un créneau pour cette année académique."
        />
      ) : (
        <GrillePlanning creneaux={creneaux} onDelete={handleSupprimer} />
      )}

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
