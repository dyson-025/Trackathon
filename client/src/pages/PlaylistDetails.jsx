import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft } from "lucide-react";
import { FileText } from "lucide-react";
import AppShell from "../components/AppShell";
import NotesModal from "../components/NotesModal";
import Loader from "../components/Loader";

export default function PlaylistDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNotes, setShowNotes] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showFullDescription, setShowFullDescription] = useState(false);
  

  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);

    if (hrs > 0) return `${hrs}h ${mins}m`;
    return `${mins}m`;
  };

  const handleToggleComplete = async (videoId, currentStatus) => {
    try {
      const response = await api.patch(`/videos/${videoId}`, {
        completed: !currentStatus,
      });

      const updatedVideo = response.data.video;

      setVideos((prev) =>
        prev.map((video) => (video._id === videoId ? updatedVideo : video)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        const response = await api.get(`/playlists/${id}`);

        setPlaylist(response.data.playlist);
        setVideos(response.data.videos);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylist();
  }, [id]);

  if (loading) {
    return (
      <Loader
        text="Loading Playlist..."
        subtitle="Fetching playlist details."
        fullscreen
      />
    );
  }
  if (!playlist) {
    return (
      <div className="min-h-screen bg-[#030005] text-white flex items-center justify-center">
        Playlist not found
      </div>
    );
  }

  const completedCount = videos.filter((v) => v.completed).length;
  const progress =
    videos.length === 0
      ? 0
      : Math.round((completedCount / videos.length) * 100);

  const totalRemainingHours = (
    videos.reduce(
      (sum, video) =>
        sum + ((video.durationInSeconds || 0) - (video.watchedSeconds || 0)),
      0,
    ) / 3600
  ).toFixed(1);

  return (
    <AppShell showBack title={playlist?.title || "Playlist"}>
      <main className="w-full max-w-6xl mx-auto px-5 pb-6">
        {/* Hero */}
        <section className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-80 aspect-video rounded-xl overflow-hidden shrink-0">
              <img
                src={playlist.thumbnailUrl}
                alt={playlist.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-3">{playlist.title}</h1>

              <div className="mb-4">
                <p
                  className={`text-sm text-neutral-400 ${
                    showFullDescription ? "" : "line-clamp-4"
                  }`}
                >
                  {playlist.description}
                </p>

                {playlist.description?.length > 300 && (
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="mt-2 text-xs text-red-400 hover:text-red-300"
                  >
                    {showFullDescription ? "See Less" : "See More"}
                  </button>
                )}
              </div>

              <div className="flex justify-between items-center text-sm text-neutral-500 mb-3">
                <span>
                  {completedCount}/{videos.length} completed
                </span>

                <span>{totalRemainingHours} hrs left</span>
              </div>

              <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Videos */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Videos</h2>

          <div className="space-y-3">
            {videos.map((video, index) => (
              <div
                key={video._id}
                className="bg-neutral-900/20 border border-neutral-800 hover:border-red-500/20 hover:bg-neutral-900/40 transition-all duration-200 rounded-xl px-3 py-2.5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-3 flex-1 min-w-0"
                    onClick={() =>
                      navigate(`/playlist/${playlist._id}/video/${video._id}`)
                    }
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleComplete(video._id, video.completed);
                      }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                        video.completed
                          ? "bg-red-500 text-black"
                          : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                      }`}
                    >
                      {video.completed ? "✓" : index + 1}
                    </button>

                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-24 rounded-lg object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium line-clamp-2">
                        {video.title}
                      </h3>

                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-neutral-500 mb-1">
                          <span>{formatDuration(video.durationInSeconds)}</span>
                          <span>{video.progressPercent}%</span>
                        </div>

                        <div className="w-full h-1 rounded-full bg-neutral-800 overflow-hidden mt-1">
                          <div
                            className="h-full bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D]"
                            style={{ width: `${video.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedVideo(video);
                      setShowNotes(true);
                    }}
                    className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                      video.notes?.trim()
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-neutral-900 border-neutral-800 hover:border-red-500/30"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-red-400" />

                    <span className="text-xs font-medium text-neutral-300">
                      {video.notes?.trim() ? "Saved" : "Notes"}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <NotesModal
        isOpen={showNotes}
        video={selectedVideo}
        onClose={() => {
          setShowNotes(false);
          setSelectedVideo(null);
        }}
        onNotesSaved={(updatedVideo) =>
          setVideos((prev) =>
            prev.map((v) => (v._id === updatedVideo._id ? updatedVideo : v)),
          )
        }
      />
    </AppShell>
  );
}
