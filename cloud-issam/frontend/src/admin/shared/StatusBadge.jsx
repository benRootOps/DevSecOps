import React from "react";
import { BADGE_COLORS, STATUS_LABELS } from "../../utils/constants";
import { Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

const icons = {
  pending: Clock,
  active: CheckCircle,
  approved: CheckCircle,
  rejected: XCircle,
};

export default function StatusBadge({ status, showIcon = true }) {
  const colors = BADGE_COLORS[status] || BADGE_COLORS.pending;
  const Icon = icons[status];
  const label = STATUS_LABELS[status] || status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
    >
      {showIcon && Icon && <Icon className="w-3.5 h-3.5" />}
      {label}
    </span>
  );
}
