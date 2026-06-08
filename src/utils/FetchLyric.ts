import type { LyricDTO } from "../hooks/useFetchLyric";
import type { FormDTO } from "../hooks/useForm";


export async function fetchFromLrcLib(track: FormDTO): Promise<LyricDTO | null> {
    try {
        let requestURL = new URL("https://lrclib.net//api/get");
        requestURL.searchParams.append("track_name", track.title);
        requestURL.searchParams.append("artist_name", track.artist);
        requestURL.searchParams.append("album_name", track.album);
        let res = await fetch(requestURL);

        console.debug("LCR Request", "ok: ", res.ok, "status: ", res.status);

        if (!res.ok) throw {
            ok: res.ok,
            redirected: res.redirected,
            status: res.status,
            message: res.statusText,
            request: JSON.stringify(track)
        };

        let json = await res.json();
        json.ok = true;
        console.debug(json)

        return json as LyricDTO;

    } catch (err) {
        console.error("RequestLyric", err);
        return null;
    }
}


export async function fetchFromMusixMatch(track: FormDTO): Promise<LyricDTO | null> {
    try {
        let requestURL = new URL("https://lrclib.net//api/get");
        requestURL.searchParams.append("track_name", track.title);
        requestURL.searchParams.append("artist_name", track.artist);
        requestURL.searchParams.append("album_name", track.album);
        let res = await fetch(requestURL);

        console.debug("LCR Request", "ok: ", res.ok, "status: ", res.status);

        if (!res.ok) throw {
            ok: res.ok,
            redirected: res.redirected,
            status: res.status,
            message: res.statusText,
            request: JSON.stringify(track)
        };

        let json = await res.json();
        json.ok = true;
        console.debug(json)

        return json as LyricDTO;

    } catch (err) {
        console.error("RequestLyric", err);
        return null;
    }
}