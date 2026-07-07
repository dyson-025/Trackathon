export default function SettingsSection({ title, description, children }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-zinc-100 tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-zinc-400 mt-1">{description}</p>
      </div>
      <div className="border border-zinc-800/80 rounded-xl bg-zinc-950/40 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
