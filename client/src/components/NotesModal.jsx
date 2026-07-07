import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function NotesModal({ isOpen, onClose, video, onNotesSaved }) {
  const [notesText, setNotesText] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (video) {
      setNotesText(video.notes || "");
    }
  }, [video]);

  if (!isOpen || !video) return null;

  const handleSave = async () => {
    try {
      setSaving(true);

      const res = await api.patch(`/videos/${video._id}/notes`, {
        notes: notesText,
      });

      onNotesSaved(res.data.video);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-[#0b0b0d] border border-neutral-800 p-5 shadow-2xl">
        <h2 className="text-lg font-bold mb-4">Video Notes</h2>

        <textarea
          value={notesText}
          onChange={(e) => setNotesText(e.target.value)}
          rows={12}
          className="w-full rounded-xl bg-neutral-900 border border-neutral-800 p-4 resize-none outline-none"
          placeholder="Write notes..."
        />

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-neutral-800"
          >
            Cancel
          </button>

          <button
            disabled={saving}
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
