import React, { useState, useEffect } from "react";
import {
  X,
  Plus,
  Lock,
  Unlock,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Calendar,
  Zap,
} from "lucide-react";
import axiosInstance from "../../utils/intercepteur";

const colors = { yellow: "#FDB913", blue: "#1E40AF", gray: "#F3F4F6" };

// Ordre logique des sections + métadonnées d'affichage
const SECTIONS_CONFIG = [
  {
    key: "CC1",
    label: "CC Semestre 1",
    desc: "Contrôle continu — ouvert dès le début d'année",
    color: colors.blue,
  },
  {
    key: "SN1",
    label: "SN Semestre 1",
    desc: "Session normale S1 — nécessite CC1",
    color: colors.yellow,
  },
  {
    key: "CC2",
    label: "CC Semestre 2",
    desc: "Contrôle continu S2 — après clôture SN1",
    color: colors.blue,
  },
  {
    key: "SN2",
    label: "SN Semestre 2",
    desc: "Session normale S2 — nécessite CC2",
    color: colors.yellow,
  },
];

// ─── Composant badge statut ────────────────────────────────────────────────
function StatutBadge({ periode }) {
  if (!periode) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-400">
        <Lock className="w-3 h-3" /> Non créée
      </span>
    );
  }
  if (periode.est_en_cours) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 font-medium">
        <CheckCircle2 className="w-3 h-3" /> En cours
      </span>
    );
  }
  if (periode.is_active) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700">
        <Clock className="w-3 h-3" /> Active (hors période)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-500">
      <Lock className="w-3 h-3" /> Inactive
    </span>
  );
}

// Construit une string locale "YYYY-MM-DDTHH:mm" SANS passer par UTC
const getLocalDatetimeString = (date = new Date()) => {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

// ─── Formulaire création période ──────────────────────────────────────────
function FormulaireCreation({ section, annee, onCreer, onAnnuler, loading }) {
  const [dateDebut, setDateDebut] = useState(getLocalDatetimeString());
  const [dateFin, setDateFin] = useState("");

  const handleSubmit = () => {
    if (!dateDebut || !dateFin) return;
    if (new Date(dateFin) <= new Date(dateDebut)) {
      alert("La date de fin doit être après la date de début.");
      return;
    }
    onCreer({
      section,
      date_debut: dateDebut,
      date_fin: dateFin,
      annee_academique: annee,
    });
  };

  return (
    <div className="mt-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <p className="text-sm font-medium text-blue-800 mb-3">
        Définir la période pour <strong>{section}</strong>
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-gray-600 mb-1">
            Date de début
          </label>
          <input
            type="datetime-local"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
            className="w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-600 mb-1">
            Date de fin
          </label>
          <input
            type="datetime-local"
            value={dateFin}
            onChange={(e) => setDateFin(e.target.value)}
            min={dateDebut}
            className="w-full px-3 py-2 text-sm border-2 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={handleSubmit}
          disabled={loading || !dateFin}
          className="flex-1 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50"
          style={{
            background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
          }}
        >
          {loading ? "Création..." : "Créer et activer"}
        </button>
        <button
          onClick={onAnnuler}
          className="px-4 py-2 rounded-lg text-sm border-2 hover:bg-gray-50"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

// ─── Ligne de section ─────────────────────────────────────────────────────
function LigneSection({
  config,
  periode,
  annee,
  onCreer,
  onToggle,
  onSupprimer,
  loading,
}) {
  const [afficherForm, setAfficherForm] = useState(false);

  const handleCreer = (data) => {
    onCreer(data);
    setAfficherForm(false);
  };

  return (
    <div className="border rounded-xl p-4 bg-white shadow-sm">
      {/* En-tête de la ligne */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ backgroundColor: config.color }}
          >
            {config.key}
          </div>
          <div>
            <p className="font-semibold text-gray-800">{config.label}</p>
            <p className="text-xs text-gray-500">{config.desc}</p>
            {periode && (
              <p className="text-xs text-gray-400 mt-0.5">
                <Calendar className="w-3 h-3 inline mr-1" />
                {new Date(periode.date_debut).toLocaleDateString("fr-FR")}
                {" → "}
                {new Date(periode.date_fin).toLocaleDateString("fr-FR")}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <StatutBadge periode={periode} />

          {/* Boutons d'action */}
          {!periode ? (
            <button
              onClick={() => setAfficherForm(!afficherForm)}
              className="p-2 rounded-lg text-white text-xs flex items-center gap-1"
              style={{ backgroundColor: colors.blue }}
              title="Créer cette période"
            >
              <Plus className="w-4 h-4" />
            </button>
          ) : (
            <>
              <button
                onClick={() => onToggle(periode.id, !periode.is_active)}
                disabled={loading}
                className={`p-2 rounded-lg text-white text-xs disabled:opacity-50 ${
                  periode.is_active ? "bg-orange-500" : "bg-green-600"
                }`}
                title={periode.is_active ? "Désactiver" : "Activer"}
              >
                {periode.is_active ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <Unlock className="w-4 h-4" />
                )}
              </button>
              {!periode.is_active && (
                <button
                  onClick={() => onSupprimer(periode.id)}
                  disabled={loading}
                  className="p-2 rounded-lg bg-red-500 text-white disabled:opacity-50"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Formulaire de création (inline) */}
      {afficherForm && (
        <FormulaireCreation
          section={config.key}
          annee={annee}
          onCreer={handleCreer}
          onAnnuler={() => setAfficherForm(false)}
          loading={loading}
        />
      )}
    </div>
  );
}

// ─── Modal principal ───────────────────────────────────────────────────────
export default function PeriodeSaisieModal({
  isOpen,
  onClose,
  annee = "2024-2025",
}) {
  const [periodes, setPeriodes] = useState([]);
  const [sectionsOuvertes, setSectionsOuvertes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Charger les périodes à l'ouverture
  useEffect(() => {
    if (isOpen) fetchPeriodes();
  }, [isOpen]);

  const fetchPeriodes = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/periodes/?annee=${annee}`);
      setPeriodes(res.data.periodes || []);
      setSectionsOuvertes(res.data.sections_ouvertes || []);
    } catch {
      showMessage("error", "Erreur lors du chargement des périodes.");
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  // Trouver la période d'une section
  const getPeriode = (sectionKey) =>
    periodes.find((p) => p.section === sectionKey) || null;

  // Créer une période
  const handleCreer = async (data) => {
    try {
      setLoading(true);
      await axiosInstance.post("/periodes/creer/", data);
      showMessage("success", `Période ${data.section} créée avec succès.`);
      await fetchPeriodes();
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de la création.";
      showMessage("error", msg);
    } finally {
      setLoading(false);
    }
  };

  // Activer / désactiver
  const handleToggle = async (periodeId, isActive) => {
    try {
      setLoading(true);
      await axiosInstance.patch(`/periodes/${periodeId}/toggle/`, {
        is_active: isActive,
      });
      const action = isActive ? "activée" : "désactivée";
      showMessage("success", `Période ${action}.`);
      await fetchPeriodes();
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de la mise à jour.";
      showMessage("error", msg);
    } finally {
      setLoading(false);
    }
  };

  // Supprimer
  const handleSupprimer = async (periodeId) => {
    if (!window.confirm("Supprimer cette période ?")) return;
    try {
      setLoading(true);
      await axiosInstance.delete(`/periodes/${periodeId}/supprimer/`);
      showMessage("success", "Période supprimée.");
      await fetchPeriodes();
    } catch (err) {
      const msg = err.response?.data?.error || "Erreur lors de la suppression.";
      showMessage("error", msg);
    } finally {
      setLoading(false);
    }
  };

  // Mode rattrapage — tout activer
  const handleToutActiver = async () => {
    if (!window.confirm("Activer toutes les sections ? (mode rattrapage)"))
      return;
    try {
      setLoading(true);
      await axiosInstance.post("/periodes/tout-activer/", {
        annee_academique: annee,
      });
      showMessage("success", "Toutes les sections sont maintenant ouvertes.");
      await fetchPeriodes();
    } catch (err) {
      showMessage("error", "Erreur lors de l'activation globale.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Contenu */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div
          className="p-6 text-white flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
          }}
        >
          <div>
            <h2 className="text-xl font-bold">
              Gestion des périodes de saisie
            </h2>
            <p className="text-sm opacity-80">Année académique : {annee}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sections ouvertes actuellement */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500 font-medium">
              Sections ouvertes :
            </span>
            {sectionsOuvertes.length === 0 ? (
              <span className="text-xs text-gray-400 italic">Aucune</span>
            ) : (
              sectionsOuvertes.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700"
                >
                  {s}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Message feedback */}
        {message && (
          <div
            className={`mx-6 mb-2 p-3 rounded-lg flex items-center gap-2 text-sm ${
              message.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            )}
            {message.text}
          </div>
        )}

        {/* Liste des sections */}
        <div className="flex-1 overflow-y-auto px-6 pb-4 space-y-3">
          {SECTIONS_CONFIG.map((config) => (
            <LigneSection
              key={config.key}
              config={config}
              periode={getPeriode(config.key)}
              annee={annee}
              onCreer={handleCreer}
              onToggle={handleToggle}
              onSupprimer={handleSupprimer}
              loading={loading}
            />
          ))}
        </div>

        {/* Footer — mode rattrapage */}
        <div className="p-6 border-t bg-gray-50">
          <button
            onClick={handleToutActiver}
            disabled={loading}
            className="w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            style={{
              background: `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`,
            }}
          >
            <Zap className="w-5 h-5" />
            Tout activer (mode rattrapage)
          </button>
          <p className="text-xs text-gray-400 text-center mt-2">
            Active toutes les sections simultanément — à utiliser uniquement en
            cas de rattrapage ou d'erreur.
          </p>
        </div>
      </div>
    </div>
  );
}
