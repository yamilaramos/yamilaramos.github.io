(() => {
    const card = document.querySelector("[data-now-playing-card]");
    if (!card) return;

    const status = card.querySelector("[data-now-playing-status]");
    const title = card.querySelector("[data-now-playing-title]");
    const artist = card.querySelector("[data-now-playing-artist]");
    const album = card.querySelector("[data-now-playing-album]");
    const cover = card.querySelector("[data-now-playing-cover]");
    const backdrop = card.querySelector("[data-now-playing-backdrop]");
    const link = card.querySelector("[data-now-playing-link]");
    const linkText = card.querySelector("[data-now-playing-link-text]");
    const endpoint = card.dataset.endpoint || "/data/spotify-now-playing.json";

    const showOffline = () => {
        card.classList.remove("is-playing");
        status.textContent = "Actualmente offline";
        title.textContent = "Sin reproducción activa";
        artist.textContent = "La canción y su portada aparecerán aquí cuando haya música.";
        album.textContent = "";
        cover.hidden = true;
        backdrop.hidden = true;
        cover.removeAttribute("src");
        backdrop.removeAttribute("src");
        link.href = "https://open.spotify.com/";
        linkText.textContent = "Escuchar en Spotify";
    };

    const safeSpotifyUrl = (value) => {
        try {
            const url = new URL(value);
            return url.protocol === "https:" && url.hostname === "open.spotify.com"
                ? url.href
                : "https://open.spotify.com/";
        } catch {
            return "https://open.spotify.com/";
        }
    };

    const showTrack = (track) => {
        if (!track || !track.title || !track.coverUrl) {
            showOffline();
            return;
        }

        card.classList.add("is-playing");
        status.textContent = "Ahora suena";
        title.textContent = track.title;
        artist.textContent = track.artist || "Artista desconocido";
        album.textContent = track.album || "";
        cover.src = track.coverUrl;
        backdrop.src = track.coverUrl;
        cover.alt = "Portada del álbum " + (track.album || "actual");
        cover.hidden = false;
        backdrop.hidden = false;
        link.href = safeSpotifyUrl(track.spotifyUrl);
        linkText.textContent = "Abrir en Spotify";
    };

    const refresh = async () => {
        try {
            const response = await fetch(endpoint + "?t=" + Date.now(), { cache: "no-store" });
            if (!response.ok) throw new Error("Snapshot no disponible");
            const data = await response.json();
            if (data.status === "playing" && data.track) {
                showTrack(data.track);
            } else {
                showOffline();
            }
        } catch {
            showOffline();
        }
    };

    refresh();
    window.setInterval(refresh, 60_000);
})();
