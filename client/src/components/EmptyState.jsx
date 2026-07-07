import { Plus } from "lucide-react";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6">
      {/* Icon */}
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-red-500/10 to-neutral-900 border border-red-500/20 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-red-400" />
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-white">{title}</h2>

      {/* Description */}
      <p className="mt-3 max-w-md text-sm leading-6 text-neutral-400">
        {description}
      </p>

      {/* Button */}
      {buttonText && (
        <button
          onClick={onClick}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] px-5 py-3 font-medium hover:opacity-90 transition"
        >
          <Plus className="w-5 h-5" />
          {buttonText}
        </button>
      )}
    </div>
  );
}
