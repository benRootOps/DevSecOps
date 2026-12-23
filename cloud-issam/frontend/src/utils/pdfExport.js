import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const BLUE = [30, 64, 175];   // #1E40AF
const YELLOW = [253, 185, 19]; // #FDB913

function addHeader(doc, title, subtitle) {
  doc.setFillColor(...BLUE);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.text("CLOUD ISSAM", 14, 12);

  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.text(title, 14, 20);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(9);
  doc.text(subtitle, 14, 35);
  doc.text(`Généré le ${new Date().toLocaleDateString("fr-FR")}`, doc.internal.pageSize.getWidth() - 14, 35, { align: "right" });
}

function addFooter(doc) {
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Page ${i}/${pageCount} — CLOUD ISSAM`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 8,
      { align: "center" }
    );
  }
}

// ─── Export liste de notes ──────────────────────────────────────────────────
export function exportNotesToPDF({ students, notes, matiereNom, niveau, filiere, specialite, enseignantNom }) {
  const doc = new jsPDF();

  addHeader(
    doc,
    "Relevé de notes",
    `${matiereNom} — ${niveau} · ${filiere} · ${specialite}  |  Enseignant : ${enseignantNom}`
  );

  const rows = students.map((s, i) => {
    const n = notes[s.id] || {};
    const cc1 = n.cc1 !== "" && n.cc1 != null ? parseFloat(n.cc1) : null;
    const sn1 = n.sn1 !== "" && n.sn1 != null ? parseFloat(n.sn1) : null;
    const cc2 = n.cc2 !== "" && n.cc2 != null ? parseFloat(n.cc2) : null;
    const sn2 = n.sn2 !== "" && n.sn2 != null ? parseFloat(n.sn2) : null;
    const moyS1 = cc1 != null && sn1 != null ? ((cc1 + sn1) / 2).toFixed(2) : "—";
    const moyS2 = cc2 != null && sn2 != null ? ((cc2 + sn2) / 2).toFixed(2) : "—";

    return [
      i + 1,
      s.matricule,
      `${s.prenom} ${s.nom}`,
      cc1 ?? "—",
      sn1 ?? "—",
      moyS1,
      cc2 ?? "—",
      sn2 ?? "—",
      moyS2,
    ];
  });

  autoTable(doc, {
    startY: 42,
    head: [["#", "Matricule", "Étudiant", "CC1", "SN1", "Moy. S1", "CC2", "SN2", "Moy. S2"]],
    body: rows,
    theme: "grid",
    headStyles: { fillColor: BLUE, textColor: 255, fontStyle: "bold" },
    alternateRowStyles: { fillColor: [243, 244, 246] },
    styles: { fontSize: 9, cellPadding: 3 },
    columnStyles: {
      0: { cellWidth: 10 },
      5: { fontStyle: "bold" },
      8: { fontStyle: "bold" },
    },
  });

  addFooter(doc);
  doc.save(`notes_${matiereNom}_${niveau}_${Date.now()}.pdf`);
}

// ─── Export planning ─────────────────────────────────────────────────────────
const JOURS_ORDRE = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM"];
const JOURS_LABEL = { LUN: "Lundi", MAR: "Mardi", MER: "Mercredi", JEU: "Jeudi", VEN: "Vendredi", SAM: "Samedi" };

export function exportPlanningToPDF({ creneaux, enseignantNom, annee }) {
  const doc = new jsPDF();

  addHeader(doc, "Emploi du temps", `Enseignant : ${enseignantNom}  |  Année : ${annee}`);

  const sorted = [...creneaux].sort((a, b) => {
    const dJour = JOURS_ORDRE.indexOf(a.jour) - JOURS_ORDRE.indexOf(b.jour);
    return dJour !== 0 ? dJour : a.heure_debut.localeCompare(b.heure_debut);
  });

  const rows = sorted.map((c) => [
    JOURS_LABEL[c.jour] || c.jour,
    `${c.heure_debut.slice(0, 5)} – ${c.heure_fin.slice(0, 5)}`,
    c.matiere_nom,
    `${c.niveau_nom} · ${c.filiere_nom} · ${c.specialite_nom}`,
    c.salle || "—",
  ]);

  autoTable(doc, {
    startY: 42,
    head: [["Jour", "Horaire", "Matière", "Classe", "Salle"]],
    body: rows,
    theme: "grid",
    headStyles: { fillColor: BLUE, textColor: 255, fontStyle: "bold" },
    alternateRowStyles: { fillColor: [243, 244, 246] },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  addFooter(doc);
  doc.save(`planning_${enseignantNom.replace(/\s/g, "_")}_${Date.now()}.pdf`);
}