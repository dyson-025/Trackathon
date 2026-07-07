import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function useDeletePlaylist(onDeleted) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = (playlistId) => {
    setSelectedPlaylist(playlistId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);

      await api.delete(`/playlists/${selectedPlaylist}`);

      if (onDeleted) {
        await onDeleted(selectedPlaylist);
      }

      setShowDeleteModal(false);
      setSelectedPlaylist(null);
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || "Failed to delete playlist.");
    } finally {
      setDeleting(false);
    }
  };

  return {
    deleting,
    showDeleteModal,
    handleDelete,
    confirmDelete,
    closeModal: () => {
      if (deleting) return;

      setShowDeleteModal(false);
      setSelectedPlaylist(null);
    },
  };
}
