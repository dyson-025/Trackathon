const axios = require("axios");

const API_KEY = process.env.YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

exports.extractPlaylistId = (url) => {
  if (!url.includes("http")) return url;

  const regExp = /[&?]list=([^&]+)/;
  const match = url.match(regExp);

  return match && match[1] ? match[1] : null;
};

exports.fetchPlaylistMetadata = async (playlistId) => {
  
  const url = `${BASE_URL}/playlists?part=snippet&id=${playlistId}&key=${API_KEY}`;

  const response = await axios.get(url);

  if (response.data.items.length === 0) {
    throw new Error("PLAYLIST_NOT_FOUND");
  }

  return response.data.items[0].snippet;
};

exports.fetchAllPlaylistVideos = async (playlistId) => {
  let videosArray = [];
  let nextPageToken = "";
  let hasNextPage = true;

  while (hasNextPage) {
    
    const url = `${BASE_URL}/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${API_KEY}&pageToken=${nextPageToken}`;

    const response = await axios.get(url);

    videosArray.push(...response.data.items);

    if (response.data.nextPageToken) {
      nextPageToken = response.data.nextPageToken;
    } else {
      hasNextPage = false;
    }
  }

  return videosArray;
};

exports.fetchVideoDurations = async (videoIds) => {
  if (videoIds.length === 0) {
    return [];
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  let allVideoItems = [];

  for (let i = 0; i < videoIds.length; i += 50) {
    const chunk = videoIds.slice(i, i + 50);
    const ids = chunk.join(",");

    const url = `${BASE_URL}/videos?part=contentDetails&id=${ids}&key=${apiKey}`;
    const response = await axios.get(url);

    allVideoItems.push(...response.data.items);
  }

  return allVideoItems;
};

exports.convertDurationToSeconds = (duration) => {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

  const hours = parseInt(match[1] || 0);
  const minutes = parseInt(match[2] || 0);
  const seconds = parseInt(match[3] || 0);

  return hours * 3600 + minutes * 60 + seconds;
};
