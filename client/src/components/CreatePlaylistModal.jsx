import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function CreatePlaylistModal({
  isOpen,
  onClose,
  onImport,
  importing,
}) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setUrl("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-neutral-800 bg-[#111] p-6">
        <h2 className="text-xl font-bold">Import Playlist</h2>

        <p className="text-sm text-neutral-400 mt-2">
          Paste a YouTube playlist URL.
        </p>

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://youtube.com/playlist?list=..."
          className="mt-5 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 outline-none focus:border-red-500"
        />

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-800 transition"
          >
            Cancel
          </button>

          <button
            disabled={importing}
            onClick={() => {
              if (!url.trim() || importing) return;

              onImport(url);
            }}
            className={`px-5 py-2 rounded-xl font-medium transition flex items-center gap-2 ${
              importing
                ? "bg-neutral-700 text-neutral-400 cursor-not-allowed"
                : "bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] hover:opacity-90"
            }`}
          >
            {importing && <Loader2 className="w-4 h-4 animate-spin" />}

            {importing ? "Importing..." : "Import Playlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
