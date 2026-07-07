const DailyActivity = require("../models/DailyActivity");
const { getLocalDateString } = require("./dateUtils");

module.exports = async (userId, durationInSeconds) => {
  const today = getLocalDateString();

  await DailyActivity.findOneAndUpdate(
    {
      userId,
      date: today,
    },
    {
      $inc: {
        videosCompleted: 1,
        minutesStudied: Math.ceil((durationInSeconds || 0) / 60),
      },
    },
    {
      upsert: true,
      new: true,
    },
  );
};
