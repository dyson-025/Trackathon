import { AlertTriangle, RefreshCw, LogOut, CheckCircle2 } from "lucide-react";

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  loadingText = "Processing...",
  variant = "danger", // danger | primary | neutral
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  let Icon = AlertTriangle;
  let iconBg = "bg-red-500/10";
  let iconColor = "text-red-400";
  let buttonClass = "bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D]";

  if (variant === "primary") {
    Icon = RefreshCw;
    iconBg = "bg-sky-500/10";
    iconColor = "text-sky-400";
    buttonClass = "bg-gradient-to-r from-sky-600 to-sky-500";
  }

  if (variant === "neutral") {
    Icon = CheckCircle2;
    iconBg = "bg-neutral-700/20";
    iconColor = "text-neutral-300";
    buttonClass = "bg-neutral-700 hover:bg-neutral-600";
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#111] shadow-2xl">
        {/* Header */}
        <div className="p-6 flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}
          >
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>

            <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-800 px-6 py-4 flex justify-end gap-3">
          <button
            disabled={loading}
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 transition disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            disabled={loading}
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-white transition disabled:opacity-50 hover:opacity-90 ${buttonClass}`}
          >
            {loading ? loadingText : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
