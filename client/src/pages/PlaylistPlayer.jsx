import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import PlayerShell from "../components/PlayerShell";
import api from "../api/axios";
import { FileText } from "lucide-react";
import NotesModal from "../components/NotesModal";
import YouTube from "react-youtube";
import Loader from "../components/Loader";

export default function PlaylistPlayer() {
  const { playlistId, videoId } = useParams();
  const [searchParams] = useSearchParams();

  const startTime = Number(searchParams.get("start") || 0);
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [player, setPlayer] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);

  const currentVideo =
    videos.find((video) => video._id === videoId) || videos[0];

  const currentIndex = videos.findIndex((v) => v._id === currentVideo?._id);

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        const res = await api.get(`/playlists/${playlistId}`);
        setPlaylist(res.data.playlist);
        setVideos(res.data.videos);
      } catch (error) {
        console.error("Error fetching playlist:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlaylist();
  }, [playlistId]);

  useEffect(() => {
    if (!player || !currentVideo) return;

    const interval = setInterval(async () => {
      try {
        const watchedSeconds = Math.floor(player.getCurrentTime());

        setCurrentTime(watchedSeconds);

        await api.patch(`/videos/${currentVideo._id}/progress`, {
          watchedSeconds,
        });

        const progressPercent = Math.min(
          100,
          Math.round((watchedSeconds / currentVideo.durationInSeconds) * 100),
        );

        setVideos((prev) =>
          prev.map((video) =>
            video._id === currentVideo._id
              ? {
                  ...video,
                  watchedSeconds,
                  progressPercent,
                  completed: progressPercent >= 95,
                }
              : video,
          ),
        );
      } catch (error) {
        console.error("Progress save failed:", error);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [player, currentVideo]);

  if (loading) {
    return (
      <Loader
        text="Loading Player..."
        subtitle="Getting everything ready."
        fullscreen
      />
    );
  }


  return (
    <PlayerShell showBack title={currentVideo?.title || "Now Playing"}>
      <div className="w-full max-w-[1440px] mx-auto h-full flex flex-col min-h-0">
        {/* HEADER */}

        {/* TWO-COLUMN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-5 px-4 md:px-6 pb-6 flex-1 min-h-0">
          {/* LEFT: PLAYER + DETAILS */}
          {/* FIXED: Removed h-full. Used flex-1 min-w-0 so it scrolls smoothly on its own without getting stuck */}
          <div className="flex-1 min-w-0 lg:overflow-y-auto lg:pr-2 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.08)_transparent]">
            <div className="space-y-4 pb-4">
              {/* Player */}
              <div className="w-full aspect-video bg-black border border-neutral-800/60 rounded-none md:rounded-xl overflow-hidden shadow-2xl shrink-0">
                <YouTube
                  key={currentVideo.ytVideoId}
                  videoId={currentVideo?.ytVideoId}
                  opts={{
                    width: "100%",
                    height: "100%",
                    playerVars: {
                      autoplay: 1,
                    },
                  }}
                  className="w-full h-full"
                  onReady={(event) => {
                    const ytPlayer = event.target;
                    setPlayer(ytPlayer);

                    const [searchParams] = useSearchParams();

                    const startTime = Number(searchParams.get("start") || 0);
                  }}
                />
              </div>

              {/* Info card */}
              <div className="bg-neutral-900/25 border border-neutral-800/50 rounded-xl p-4 md:p-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase text-red-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      Now Playing
                    </span>
                    <span className="text-[10px] text-neutral-600 font-mono">
                      {currentIndex + 1} / {videos.length}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedVideo(currentVideo);
                      setShowNotes(true);
                    }}
                    className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                      currentVideo?.notes?.trim()
                        ? "bg-red-500/10 border-red-500/20"
                        : "bg-neutral-900 border-neutral-800 hover:border-red-500/30"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-red-400" />
                    <span className="text-xs font-medium text-neutral-300">
                      {currentVideo?.notes?.trim() ? "Saved" : "Notes"}
                    </span>
                  </button>
                </div>

                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-100 leading-snug">
                  {currentVideo?.title}
                </h1>

                <div className="h-px w-full bg-neutral-800/60" />

                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                  {showFullDesc
                    ? currentVideo?.description
                    : `${currentVideo?.description?.slice(0, 240)}...`}
                </p>

                {currentVideo?.description?.length > 240 && (
                  <button
                    onClick={() => setShowFullDesc(!showFullDesc)}
                    className="text-xs font-medium text-red-400 hover:text-red-300 transition"
                  >
                    {showFullDesc ? "Show Less" : "Show More"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: PLAYLIST QUEUE */}
          {/* FIXED: Locked the column on desktop so the inner list scrolls cleanly without breaking layout */}
          <aside className="w-full lg:w-[380px] xl:w-[420px] shrink-0 border border-neutral-800/80 bg-neutral-950/90 rounded-xl overflow-hidden flex flex-col lg:min-h-0 shadow-xl mb-4 lg:mb-0">
            {/* Queue header */}
            <div className="px-4 py-3.5 bg-neutral-900/50 border-b border-neutral-800 shrink-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-neutral-100">
                  Playlist Queue
                </h2>
                <span className="text-[10px] font-mono text-neutral-500">
                  {currentIndex + 1} / {videos.length}
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5 truncate">
                {playlist?.title}
              </p>
            </div>

            {/* Scroll container */}
            <div className="lg:flex-1 lg:overflow-y-auto p-2 space-y-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.08)_transparent]">
              {videos.map((video, index) => {
                const isActive = video._id === currentVideo?._id;
                return (
                  <div
                    key={video._id}
                    onClick={() =>
                      navigate(`/playlist/${playlistId}/video/${video._id}`)
                    }
                    className={`rounded-lg p-2 cursor-pointer border transition-all duration-150 flex gap-3 group ${
                      isActive
                        ? "bg-red-500/10 border-red-500/30"
                        : "bg-transparent hover:bg-neutral-900/60 border-transparent hover:border-neutral-800/50"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative shrink-0">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-[100px] aspect-video rounded-md object-cover bg-neutral-900 block"
                        loading="lazy"
                      />
                      <div
                        className={`absolute bottom-1 right-1 px-1 py-0.5 rounded text-[9px] font-mono ${isActive ? "bg-red-600 text-white" : "bg-black/80 text-neutral-300"}`}
                      >
                        {index + 1}
                      </div>
                    </div>

                    {/* Text + progress */}
                    <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5 gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={`text-xs font-medium line-clamp-2 leading-snug flex-1 ${
                            isActive
                              ? "text-red-300"
                              : "text-neutral-200 group-hover:text-white"
                          }`}
                        >
                          {video.title}
                        </p>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedVideo(video);
                            setShowNotes(true);
                          }}
                          className={`p-1 rounded-md transition shrink-0 ${
                            video.notes?.trim()
                              ? "bg-red-500/15 text-red-400"
                              : "text-neutral-500 hover:text-red-400 hover:bg-neutral-800"
                          }`}
                        >
                          <FileText className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        {/* Visual progress bar */}
                        {video.progressPercent > 0 && (
                          <div className="h-0.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-red-500 rounded-full"
                              style={{ width: `${video.progressPercent}%` }}
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                          {video.progressPercent > 0 && (
                            <span className="text-red-400/80">
                              {video.progressPercent === 100
                                ? "Done"
                                : `${video.progressPercent}%`}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>

      <NotesModal
        isOpen={showNotes}
        video={selectedVideo || currentVideo}
        onClose={() => setShowNotes(false)}
        onNotesSaved={(updatedVideo) =>
          setVideos((prev) =>
            prev.map((v) => (v._id === updatedVideo._id ? updatedVideo : v)),
          )
        }
      />
    </PlayerShell>
  );
}
