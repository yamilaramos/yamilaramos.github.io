import { readFile, writeFile } from "node:fs/promises";

const output = "data/spotify-now-playing.json";
const offline = { status: "offline", track: null };

async function getSnapshot() {
    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
    const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
    if (!clientId || !clientSecret || !refreshToken) return offline;

    const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            Authorization: "Basic " + Buffer.from(clientId + ":" + clientSecret).toString("base64"),
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refreshToken
        })
    });
    if (!tokenResponse.ok) return offline;
    const token = await tokenResponse.json();

    const playbackResponse = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
        headers: { Authorization: "Bearer " + token.access_token }
    });
    if (playbackResponse.status === 204 || !playbackResponse.ok) return offline;

    const playback = await playbackResponse.json();
    const item = playback?.item;
    if (!playback?.is_playing || item?.type !== "track" || !item?.album) return offline;

    const images = Array.isArray(item.album.images) ? item.album.images : [];
    const cover = images.find((image) => image.width >= 300) || images[0];
    const spotifyUrl = item.external_urls?.spotify;
    if (!item.name || !cover?.url || !spotifyUrl) return offline;

    return {
        status: "playing",
        track: {
            title: item.name,
            artist: (item.artists || []).map((entry) => entry.name).filter(Boolean).join(", "),
            album: item.album.name || "",
            coverUrl: cover.url,
            spotifyUrl
        }
    };
}

let snapshot = offline;
try {
    snapshot = await getSnapshot();
} catch (error) {
    console.error("Spotify update failed; publishing offline state (" + error.name + ").");
}

const contents = JSON.stringify(snapshot, null, 2) + "\n";
let previous = "";
try {
    previous = await readFile(output, "utf8");
} catch {
    // The first workflow run creates the public snapshot file.
}

if (previous !== contents) {
    await writeFile(output, contents, "utf8");
}
