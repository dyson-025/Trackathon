import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function useResyncPlaylist(onResynced) {
  const [showResyncModal, setShowResyncModal] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const handleResync = (playlistId) => {
    setSelectedPlaylist(playlistId);
    setShowResyncModal(true);
  };

  const confirmResync = async () => {
    try {
      setSyncing(true);

      const res = await api.post(`/playlists/${selectedPlaylist}/resync`);

      if (onResynced) {
        await onResynced(selectedPlaylist);
      }

      const added = res.data.addedVideos;

      if (added === 0) {
        toast.success("Playlist is already up to date.");
      } else if (added === 1) {
        toast.success("1 new video added.");
      } else {
        toast.success(`${added} new videos added.`);
      }

      setShowResyncModal(false);
      setSelectedPlaylist(null);
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || "Failed to resync playlist.");
    } finally {
      setSyncing(false);
    }
  };

  const closeModal = () => {
    if (syncing) return;

    setShowResyncModal(false);
    setSelectedPlaylist(null);
  };

  return {
    syncing,
    showResyncModal,
    handleResync,
    confirmResync,
    closeModal,
  };
}
