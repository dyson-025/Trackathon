import React, { useState, useEffect, useRef } from "react";

export default function Heatmap({ heatmap = {}, days = 365 }) {
  const scrollContainerRef = useRef(null);
  const allDays = [];
  const today = new Date();
  const [tooltip, setTooltip] = useState(null);
  const canHover = window.matchMedia("(hover: hover)").matches;

  // 1. Generate date objects for the specified timeframe
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);
    const key = date.toLocaleDateString("en-CA"); // Format: YYYY-MM-DD

    allDays.push({
      date,
      key,
      activity: heatmap[key] || {
        videosCompleted: 0,
        minutesStudied: 0,
      },
    });
  }

  // 2. Pad the beginning so index 0 ALWAYS starts on a Monday
  const firstDayOfWeek = (allDays[0].date.getDay() + 6) % 7;
  for (let i = 0; i < firstDayOfWeek; i++) {
    allDays.unshift(null);
  }

  // 3. Pad the end so the last week has exactly 7 rows (ends on Sunday)
  while (allDays.length % 7 !== 0) {
    allDays.push(null);
  }

  // 4. Chunk into weeks (columns of 7 days)
  const weeks = [];
  for (let i = 0; i < allDays.length; i += 7) {
    weeks.push(allDays.slice(i, i + 7));
  }

  // 5. Automatically scroll to the far right (current date) on initial render
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft =
        scrollContainerRef.current.scrollWidth;
    }
  }, [weeks.length]);

  // 6. Map each week to its primary month name
  const weekMonths = weeks.map((week) => {
    const firstValidDay = week.find((d) => d !== null);
    return firstValidDay
      ? firstValidDay.date.toLocaleString("default", { month: "short" })
      : "";
  });

  // 7. Find the center week index for each month so the label sits in the middle
  const centerWeekIndices = new Map();
  let startIdx = 0;

  for (let i = 0; i <= weekMonths.length; i++) {
    if (i === weekMonths.length || weekMonths[i] !== weekMonths[startIdx]) {
      const endIdx = i - 1;
      const midIdx = startIdx + Math.floor((endIdx - startIdx) / 2);
      if (weekMonths[startIdx]) {
        centerWeekIndices.set(midIdx, weekMonths[startIdx]);
      }
      startIdx = i;
    }
  }

  const getColor = (activity) => {
    const videos = activity?.videosCompleted ?? 0;

    if (videos === 0) return "bg-neutral-800";
    if (videos === 1) return "bg-red-500/25";
    if (videos <= 3) return "bg-red-500/60";

    return "bg-red-500";
  };

  return (
    <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-5 w-full">
      <h2 className="text-sm font-semibold mb-4 text-white">
        Consistency Heatmap
      </h2>

      <div className="flex gap-3">
        {/* Day Labels Column (Left) */}
        <div className="flex flex-col gap-1 text-[11px] text-neutral-500 shrink-0 select-none pt-6">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div
              key={day}
              className="h-4 flex items-center justify-end font-medium leading-none"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Heatmap Grid & Centered Month Header (Right) */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto flex-1 pb-3 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-neutral-900/50 [&::-webkit-scrollbar-thumb]:bg-neutral-700/60 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-neutral-600"
        >
          <div className="flex gap-1 w-max">
            {weeks.map((week, weekIndex) => {
              const monthLabel = centerWeekIndices.get(weekIndex);
              const isNewMonth =
                weekIndex > 0 &&
                weekMonths[weekIndex] !== weekMonths[weekIndex - 1];

              return (
                <div
                  key={weekIndex}
                  className={`flex flex-col gap-1 ${isNewMonth ? "ml-3.5" : ""}`}
                >
                  {/* Month Label Row (Centered over the middle column of each month) */}
                  <div className="h-5 text-[11px] text-neutral-400 font-medium relative w-4">
                    {monthLabel && (
                      <span className="absolute left-1/2 -translate-x-1/2 top-0 whitespace-nowrap select-none">
                        {monthLabel}
                      </span>
                    )}
                  </div>

                  {/* 7-Day Squares Column */}
                  {week.map((day, dayIndex) =>
                    day ? (
                      <div
                        key={day.key}
                        onMouseEnter={
                          canHover
                            ? (e) =>
                                setTooltip({
                                  day,
                                  x: e.clientX,
                                  y: e.clientY,
                                })
                            : undefined
                        }
                        onMouseLeave={
                          canHover ? () => setTooltip(null) : undefined
                        }
                        className={`w-4 h-4 rounded transition-all duration-200 hover:scale-110 cursor-pointer ${getColor(day.activity)}`}
                      />
                    ) : (
                      /* Placeholder for alignment padding */
                      <div
                        key={`empty-${dayIndex}`}
                        className="w-4 h-4 rounded bg-transparent"
                      />
                    ),
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend (Bottom Right) */}
      <div className="flex items-center justify-start gap-2 mt-4 text-xs text-neutral-400 select-none">
        <span>Less</span>
        <div className="flex items-center gap-1">
          <div
            title="0 videos"
            className="w-3.5 h-3.5 rounded bg-neutral-800"
          />
          <div title="1 video" className="w-3.5 h-3.5 rounded bg-red-500/25" />
          <div
            title="2-3 videos"
            className="w-3.5 h-3.5 rounded bg-red-500/60"
          />
          <div title="4+ videos" className="w-3.5 h-3.5 rounded bg-red-500" />
        </div>
        <span>More</span>
      </div>

      {canHover && tooltip && (
        <div
          className="fixed z-50 pointer-events-none rounded-xl border border-neutral-700 bg-[#111] px-4 py-3 shadow-2xl"
          style={{
            left: tooltip.x + 16,
            top: tooltip.y - 16,
          }}
        >
          <p className="font-semibold">
            {tooltip.day.date.toLocaleDateString()}
          </p>

          <p className="text-sm text-neutral-400 mt-2">
            🎬 {tooltip.day.activity.videosCompleted} videos
          </p>

          <p className="text-sm text-neutral-400">
            ⏱ {tooltip.day.activity.minutesStudied} mins
          </p>
        </div>
      )}
    </div>
  );
}
