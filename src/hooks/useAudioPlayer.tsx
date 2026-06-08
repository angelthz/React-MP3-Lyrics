import { useEffect, useRef, useState, type RefObject } from "react";
import { logger } from "../utils/Logger";


export interface PlayerState {
    duration: number;
    time: number;
    volume: number;
    playing: boolean;
}

export interface PlayerControls {
    play: () => void;
    pause: () => void;
    mute: () => void;
    unmute: () => void;
    volumeUp: (vol: number) => void;
    volumeDown: (vol: number) => void;
    forward: () => void;
    rewind: () => void;
    restart: () => void;
    reset: () => void;
}


export default function useAudioPlayer(src: string) {

    const [playing, setPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [time, setTime] = useState(0);
    const [volume, setVolume] = useState(1);

    const source = useRef<HTMLAudioElement>(new Audio(src));

    const playerControls = {
        play: () => {
            source.current.play();
            setPlaying(true);
        },
        pause: () => {
            source.current.pause();
            setPlaying(false);
        },
        mute: () => {
            source.current.volume = 0;
        },
        unmute: () => {
            source.current.volume = 1;
        },
        volumeUp: (vol: number) => {
            source.current.volume = vol;
        },
        volumeDown: (vol: number) => {
            source.current.volume = vol;
        },
        forward: () => {
            source.current.currentTime = source.current.currentTime + 5;
        },
        rewind: () => {
            source.current.currentTime = source.current.currentTime - 5;
        },
        restart: () => {
            source.current.pause();
            source.current.currentTime = 0;
            source.current.play();
            setTime(0);
            setPlaying(true);
        },
        reset: () => {
            source.current.pause();
            source.current.currentTime = 0;
            setTime(0);
            setPlaying(false);

        }
    }

    const handleProgress = (event: React.ChangeEvent) => {
        let selectedTime = Number.parseInt(((event.target as HTMLInputElement).value));
        source.current.currentTime = selectedTime;
        // setTime(selectedTime);
    }

    useEffect(() => {
        let audio = source.current;
        //handlers
        const handleLoaded = () => { setDuration(audio.duration); };
        const handleTimeUpdate = () => setTime(audio.currentTime);
        const handlevVolume = () => setVolume(audio.volume);
        const handlePlay = () => setPlaying(true);
        const handlePause = () => setPlaying(false);
        const handleEnd = () => {
            audio.pause();
            audio.currentTime = 0;
        }
        //events
        audio.addEventListener("loadedmetadata", handleLoaded);
        audio.addEventListener("timeupdate", handleTimeUpdate);
        audio.addEventListener("volumechange", handlevVolume);
        audio.addEventListener("playing", handlePlay);
        audio.addEventListener("pause", handlePause);
        audio.addEventListener("ended", handleEnd);

        return () => {
            logger.log("unmount player");
            audio.pause();
            audio.currentTime = 0;
            audio.removeEventListener("loadedmetadata", handleLoaded);
            audio.removeEventListener("timeupdate", handleTimeUpdate);
            audio.removeEventListener("volumechange", handlevVolume);
            audio.removeEventListener("playing", handlePlay);
            audio.removeEventListener("pause", handlePause);
            audio.removeEventListener("ended", handleEnd);
        };
    }, []);


    return {
        playing, duration, time, volume, playerControls, handleProgress
    }
};