import { Menu, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TopBar({ title, showBack = false, onMenuClick }) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-4 shrink-0">
      <button
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition"
      >
        <Menu className="w-5 h-5" />
      </button>

      {title && (
        <h1 className="absolute left-1/2 -translate-x-1/2 text-sm md:text-base font-semibold text-neutral-200">
          {title}
        </h1>
      )}

      {showBack ? (
        <button
          onClick={handleBack}
          aria-label="Go back"
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      ) : (
        <div className="w-20" aria-hidden="true" />
      )}
    </header>
  );
}
