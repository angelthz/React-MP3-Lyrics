import { useState } from "react";
import { logger } from "../utils/Logger";

export interface LyricDTO {
    albumName: string;
    artistName: string;
    duration: number;
    id: number;
    instrumental: boolean;
    name: string;
    plainLyrics: string | null;
    syncedLyrics: string | null;
    trackName: string;
    ok: boolean;
}

export interface FormDTO {
    title: string;
    artist: string;
    album: string;
}

export interface FetchFunction {
    (params: FormDTO): Promise<LyricDTO | null>
}

interface UseFetchLyric {
    isLoading: boolean;
    fetchLyrics: (params: FormDTO) => Promise<LyricDTO | null>;
}

export default function useFetchLyric(fetchFun: FetchFunction): UseFetchLyric {
    const [isLoading, setIsloading] = useState(false);

    const fetchLyrics = async (params: FormDTO): Promise<LyricDTO | null> => {
        try {
            setIsloading(true);
            logger.log("Data Request:", params)
            //call to use Fetch
            //fetch data
            let res = await fetchFun(params);

            if (res)
                return res;
            else
                throw new Error("Failed to fetch lyrics");
        } catch (err) {
            console.error(err);
            return null;
        }
        finally {
            setIsloading(false);
        }
    };

    return {
        isLoading,
        fetchLyrics
    }
}