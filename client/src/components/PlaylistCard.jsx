import { ArrowRight, Trash2, RefreshCw } from "lucide-react";
import DropdownMenu from "./DropdownMenu";

export default function PlaylistCard({
    playlist,
    onClick,
    onDelete,
    onResync,
}) {
  const completed = playlist.completedVideos || 0;
  const total = playlist.totalVideos || 0;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div
      onClick={onClick}
      className="relative group cursor-pointer rounded-xl border border-neutral-800 bg-neutral-900/30 p-3 hover:border-red-500/30 hover:bg-neutral-900/50 transition-all"
    >
      {/* Delete Button */}
      <div className="absolute top-3 right-3 z-10">
        <DropdownMenu
          items={[
            {
              label: "Resync Playlist",
              icon: RefreshCw,
              onClick: () => onResync(playlist._id),
            },
            {
              label: "Delete Playlist",
              icon: Trash2,
              danger: true,
              onClick: () => onDelete(playlist._id),
            },
          ]}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Thumbnail */}
        <img
          src={playlist.thumbnailUrl}
          alt={playlist.title}
          className="w-full sm:w-36 aspect-video rounded-lg object-cover shrink-0"
        />

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between min-w-0 pr-10">
          <div>
            <h3 className="text-base font-semibold text-white line-clamp-2 group-hover:text-red-300 transition">
              {playlist.title}
            </h3>

            <div className="flex items-center gap-4 mt-2 text-xs text-neutral-400">
              <span>
                {completed} / {total} videos
              </span>

              <span>{playlist.remainingHours || 0} hrs left</span>

              <span>{progress}%</span>
            </div>

            <div className="mt-3 h-1 rounded-full bg-neutral-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#BA3C3C] to-[#E04D4D]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <div className="flex items-center gap-2 text-sm text-red-400 font-medium group-hover:translate-x-1 transition">
              Continue
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
