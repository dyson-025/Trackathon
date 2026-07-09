import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import api from "../../api/axios";

export default function NotesModal({ isOpen, onClose, video, onNotesSaved }) {
  const [notesText, setNotesText] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (video) {
      queueMicrotask(() => {
        setNotesText(video.notes ?? "");
      });
    }
  }, [video]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !saving) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, saving, onClose]);

  if (!isOpen || !video) {
    return null;
  }

  const handleSave = async () => {
    if (saving) return;

    try {
      setSaving(true);

      const res = await api.patch(`/videos/${video._id}/notes`, {
        notes: notesText.trim(),
      });

      onNotesSaved(res.data.video);

      toast.success("Notes saved successfully.");

      onClose();
    } catch (error) {
      console.error("[Notes Save]", error.message);

      toast.error(error.response?.data?.message ?? "Failed to save notes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notes-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-neutral-800 bg-[#0b0b0d] p-5 shadow-2xl">
        <h2 id="notes-modal-title" className="mb-4 text-lg font-bold">
          Video Notes
        </h2>

        <textarea
          autoFocus
          rows={12}
          value={notesText}
          onChange={(e) => setNotesText(e.target.value)}
          placeholder="Write notes..."
          className="w-full resize-none rounded-xl border border-neutral-800 bg-neutral-900 p-4 outline-none"
        />

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (!saving) {
                onClose();
              }
            }}
            className="rounded-lg bg-neutral-800 px-4 py-2 transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="rounded-lg bg-red-500 px-4 py-2 transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
