const DailyActivity = require("../models/DailyActivity");
const { getLocalDateString } = require("../utils/dateUtils");

const MS_PER_DAY = 1000 * 60 * 60 * 24;

exports.getStreakData = async (req, res) => {
  try {
    const activities = await DailyActivity.find({
      userId: req.user.id,
    }).sort({
      date: 1,
    });

    const dateMap = Object.create(null);

    for (const activity of activities) {
      dateMap[activity.date] = {
        videosCompleted: activity.videosCompleted,
        minutesStudied: activity.minutesStudied,
      };
    }

    const dates = Object.keys(dateMap).sort();

    const totalMinutes = activities.reduce(
      (sum, day) => sum + day.minutesStudied,
      0,
    );

    let currentStreak = 0;
    let longestStreak = 0;
    let streak = 0;

    for (let i = 0; i < dates.length; i++) {
      if (i === 0) {
        streak = 1;
      } else {
        const prev = new Date(dates[i - 1]);
        const curr = new Date(dates[i]);

        const diffDays = (curr - prev) / MS_PER_DAY;

        streak = Math.round(diffDays) === 1 ? streak + 1 : 1;
      }

      longestStreak = Math.max(longestStreak, streak);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; ; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);

      if (dateMap[getLocalDateString(checkDate)]) {
        currentStreak++;
      } else {
        break;
      }
    }

    res.status(200).json({
      success: true,
      heatmap: dateMap,
      totalMinutesStudied: totalMinutes,
      currentStreak,
      longestStreak,
    });
  } catch (error) {
    console.error("[Streak]", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch streak data",
    });
  }
};
