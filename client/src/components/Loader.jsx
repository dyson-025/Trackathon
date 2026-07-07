export default function Loader({
  text = "Loading...",
  subtitle = "Please wait...",
  fullscreen = false,
  size = "md",
}) {
  const spinnerSize = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center ${
        fullscreen ? "min-h-screen bg-[#030005]" : "h-[70vh]"
      }`}
    >
      {/* Spinner */}
      <div className={`relative ${spinnerSize[size]}`}>
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-neutral-800" />

        {/* Animated ring */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-red-500 border-r-red-500 animate-spin" />

        {/* Center glow */}
        <div className="absolute inset-3 rounded-full bg-red-500/15 blur-sm" />
      </div>

      {/* Text */}
      <div className="mt-6 text-center">
        <h2 className="text-sm md:text-base font-semibold text-white">
          {text}
        </h2>

        <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
      </div>
    </div>
  );
}
