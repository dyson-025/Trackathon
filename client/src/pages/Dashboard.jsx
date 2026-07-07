import React, { useState, useEffect } from "react";
import { ListMusic, Tv, CheckCircle2 } from "lucide-react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import PlaylistCard from "../components/PlaylistCard";
import useDeletePlaylist from "../hooks/useDeletePlaylist";
import useResyncPlaylist from "../hooks/useResyncPlaylist";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import CreatePlaylistModal from "../components/CreatePlaylistModal";
import useImportPlaylist from "../hooks/useImportPlaylist";
import formatTime from "../utils/formatTime";
import Heatmap from "../components/Heatmap";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [streakData, setStreakData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [continueData, setContinueData] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [dashboardRes, streakRes] = await Promise.all([
        api.get("/dashboard"),
        api.get("/streak"),
      ]);

      setDashboardData(dashboardRes.data);

      try {
        const continueRes = await api.get("/dashboard/continue");
        setContinueData(continueRes.data);
      } catch {
        setContinueData(null);
      }

      setStreakData(streakRes.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const { deleting, showDeleteModal, handleDelete, confirmDelete, closeModal } =
    useDeletePlaylist(fetchData);

  const {
    syncing,
    showResyncModal,
    handleResync,
    confirmResync,
    closeModal: closeResyncModal,
  } = useResyncPlaylist(fetchData); 

  const {
    importing,
    showModal,
    openModal,
    closeModal: closeImportModal,
    handleImport,
  } = useImportPlaylist(fetchData, "/library");

  if (loading) {
    return (
      <Loader
        text="Loading Dashboard..."
        subtitle="Preparing your learning insights."
        fullscreen
      />
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#030005] text-red-400 flex items-center justify-center">
        {error}
      </div>
    );
  }

  const stats = [
    {
      title: "Total Playlists",
      value: dashboardData.stats.totalPlaylists,
      icon: ListMusic,
      color: "text-red-400",
    },
    {
      title: "Total Videos",
      value: dashboardData.stats.totalVideos,
      icon: Tv,
      color: "text-neutral-300",
    },
    {
      title: "Completed Videos",
      value: dashboardData.stats.completedVideos,
      icon: CheckCircle2,
      color: "text-emerald-400",
    },
  ];

  const recentPlaylists = dashboardData.recentPlaylists || [];
  const hasPlaylists = dashboardData.stats.totalPlaylists > 0;

  return (
    <AppShell title="Dashboard" showBack={false}>
      {!hasPlaylists ? (
        <EmptyState
          icon={ListMusic}
          title="Welcome to Trackathon"
          description="Import your first YouTube playlist to unlock progress tracking, notes, streaks, analytics, and distraction-free learning."
          buttonText="Import Playlist"
          onClick={openModal}
        />
      ) : (
        <>
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-5 pb-6">
            {/* Stats */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={idx}
                    className="bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-xl backdrop-blur-md flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold mt-1 text-gray-100">
                        {stat.value}
                      </p>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center justify-center ${stat.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                );
              })}

              {/* Streak */}
              <div className="bg-gradient-to-br from-[#BA3C3C]/15 to-neutral-900 border border-red-500/15 rounded-xl p-4 backdrop-blur-md flex flex-col justify-between">
                <div>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    Current Streak
                  </p>

                  <h2 className="text-2xl font-bold mt-1 flex items-center gap-1">
                    {streakData.currentStreak}
                    <span className="text-xl">🔥</span>
                  </h2>
                </div>

                <p className="text-[10px] text-neutral-500 mt-1">
                  Longest streak: {streakData.longestStreak} days
                </p>
              </div>
            </section>

            {/* Heatmap + Continue */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
              {/* Heatmap */}
              <Heatmap heatmap={streakData.heatmap} />

              {/* Continue Learning */}
              <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-5">
                <p className="text-xs uppercase tracking-wider text-neutral-400 mb-4">
                  Continue Learning
                </p>

                {continueData ? (
                  <>
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Thumbnail */}
                      <div className="w-full sm:w-44 aspect-video rounded-xl object-cover">
                        <img
                          src={continueData.video.thumbnailUrl}
                          alt={continueData.video.title}
                          className="w-full h-full object-full"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-between flex-1 flex flex-col">
                        <div>
                          <h2 className="text-lg font-bold">
                            {continueData.playlist.title}
                          </h2>

                          <p className="text-red-400 text-sm mt-2">
                            ▶ {continueData.video.title}
                          </p>

                          <p className="text-xs text-neutral-500 mt-2">
                            Resume at{" "}
                            {formatTime(continueData.video.watchedSeconds)}
                          </p>
                        </div>

                        <div className="mt-4">
                          <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D]"
                              style={{
                                width: `${continueData.video.progressPercent}%`,
                              }}
                            />
                          </div>

                          <button
                            onClick={() =>
                              navigate(
                                `/playlist/${continueData.playlist._id}/video/${continueData.video._id}?start=${continueData.video.watchedSeconds}`,
                              )
                            }
                            className="w-full sm:w-fit mt-5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D] font-semibold hover:opacity-90 transition"
                          >
                            Resume Learning
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-neutral-500">Nothing to continue yet.</p>
                )}
              </div>
            </section>

            {/* Recent Playlists */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold">Recent Playlists</h2>

                <button
                  onClick={() => navigate("/library")}
                  className="text-xs text-red-400 hover:text-red-300 transition"
                >
                  See All →
                </button>
              </div>

              <div className="space-y-2">
                {recentPlaylists.map((playlist) => (
                  <PlaylistCard
                    key={playlist._id}
                    playlist={playlist}
                    onClick={() => navigate(`/playlist/${playlist._id}`)}
                    onDelete={handleDelete}
                    onResync={handleResync}
                  />
                ))}
              </div>
            </section>
          </div>

          <ConfirmModal
            variant="primary"
            isOpen={showResyncModal}
            title="Resync Playlist?"
            message="Trackathon will check YouTube for newly added videos. Your progress, notes, and completed videos will be preserved."
            loading={syncing}
            loadingText="Syncing..."
            confirmText="Resync Playlist"
            onCancel={closeResyncModal}
            onConfirm={confirmResync}
          />

          <ConfirmModal
            variant="danger"
            isOpen={showDeleteModal}
            title="Delete Playlist?"
            message="This will permanently delete this playlist, all progress, and all notes. This action cannot be undone."
            loading={deleting}
            loadingText="Deleting..."
            confirmText="Delete Playlist"
            onCancel={closeModal}
            onConfirm={confirmDelete}
          />

          <CreatePlaylistModal
            isOpen={showModal}
            onClose={closeImportModal}
            onImport={handleImport}
            importing={importing}
          />
        </>
      )}
    </AppShell>
  );
}
