import { useEffect, useRef, useState } from "react";
import { Time } from "../../utils/Time";
import Button from "../controls/Button";
import { getCurrentFileContext } from "../../context/FileUploaderContext";
import useAudioPlayer from "../../hooks/useAudioPlayer";
import Player from "../player/Player";
import LyricTest from "./LyricsTest";
import { LyricUtils, type LyricLine } from "../../utils/Lyric-Utils";
import TableDiv from "./TableDiv";


interface Props {
    lyricText: string,
    updateTextLyric: (text: string) => void;
    closeModal: () => void;
}

enum Mode {
    SYNC = "sync",
    TEST = "test"
}

export interface LyricsObj {
    isSync: boolean;
    source: string;
    lyrics: LyricLine[];
}




export default function SyncTool({ lyricText, updateTextLyric, closeModal }: Props) {
    //context
    const { currentFile } = getCurrentFileContext();
    //component state vars
    const [lyricsArr, setLyricsArr] = useState<LyricLine[]>([]);
    const [mode, setMode] = useState<Mode>(Mode.SYNC);
    //audio Player hook
    const { playing, time, duration, volume, playerControls, handleProgress } = useAudioPlayer(currentFile?.getTrackURL()!);
    //refs
    const timeRef = useRef(0);
    const playingRef = useRef(false);
    const lyricsRef = useRef<LyricLine[]>([]);

    //handlers
    const updateLyricTime = (id: string, tms: number, sync: boolean) => { setLyricsArr(prev => prev.map(item => item.id === id ? { ...item, start: tms, sync } : item)) };

    const saveChanges = () => {
        let text = lyricsArr.map(lyric => `[${Time.toFullTMS(lyric.tms)}] ${lyric.text}`).join("\n");
        updateTextLyric(text);
        closeModal();
    };

    const openTestMode = () => {
        setMode(Mode.TEST);
        playerControls.restart();
    }
    const closeTestMode = () => {
        setMode(Mode.SYNC);
        playerControls.restart();
        playerControls.pause();
    }

    const resetLyrics = () => {
        playerControls.reset();
        setLyricsArr(lyricsArr.map((lyric, idx) => ({ ...lyric, id: `${idx + Date.now()}`, tms: 0, sync: false })));
    };



    //effects
    useEffect(() => {
        console.debug("Mounting Key events");
        let isPressed = false;

        const handleKeyDown = (e: KeyboardEvent) => {
            // if (!timeRef.current.playing || e.key !== "Enter") return;
            // if (playingRef.current)

            if ((e.key === "Enter" && playingRef.current) && !isPressed) {
                e.preventDefault();
                isPressed = true;
                console.debug("Adding Timestamp", isPressed, e.key)
                let cur = timeRef.current;
                let pos = lyricsRef.current.findIndex(ly => !ly.sync);
                if (pos >= 0) {
                    console.debug("Add Sync: ", lyricsRef.current[pos])
                    setLyricsArr(lyricsRef.current.map((ly, idx) => idx === pos ? { ...ly, tms: cur, sync: true, id: LyricUtils.genId() } : { ...ly, id: LyricUtils.genId() }))
                }
            }


        };

        const handleDelete = (e: KeyboardEvent) => {
            if ((e.key === "Backspace" && playingRef.current) && !isPressed) {
                e.preventDefault();
                isPressed = true;
                console.debug("Deleting Timestamp", isPressed)
                let pos = lyricsRef.current.findLastIndex(ly => ly.sync)

                if (pos >= 0) {
                    console.debug("Delete Sync: ", lyricsRef.current[pos])
                    setLyricsArr(lyricsRef.current.map((ly, idx) => idx === pos ? { ...ly, tms: 0, sync: false, id: LyricUtils.genId() } : { ...ly, id: LyricUtils.genId() }))
                }
            }

        };

        const handleSpaceBar = (e: KeyboardEvent) => {
            if ((e.code === "Space" && playingRef.current) && !isPressed) {
                e.preventDefault();
                isPressed = true;
                console.debug("Code: ", e.code, "Key: ", e.key)
                let lastSync = lyricsRef.current.findLastIndex(ly => ly.sync);

                if (lastSync >= 0) {
                    let arr = [...lyricsRef.current];
                    arr.splice(lastSync + 1, 0, {
                        id: LyricUtils.genId(),
                        text: " ",
                        tms: timeRef.current,
                        sync: true,
                        edit: false
                    })
                    console.debug(arr)
                    setLyricsArr(arr)
                }
            }



        };

        const testKeyUp = (e: KeyboardEvent) => {
            isPressed = false;
            console.debug("keydown enable")
        }

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("keydown", handleDelete);
        document.addEventListener("keydown", handleSpaceBar);
        document.addEventListener("keyup", testKeyUp);

        return () => {
            console.debug("Unmounting Key events");
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("keydown", handleDelete);
            document.removeEventListener("keydown", handleSpaceBar);
            document.removeEventListener("keyup", testKeyUp);
        }
    }, []);

    useEffect(() => {
        setLyricsArr(LyricUtils.spliteLyric(lyricText).map(ly => ({ ...ly, sync: false })));
    }, [lyricText]);


    useEffect(() => {
        timeRef.current = time;
        playingRef.current = playing;
        lyricsRef.current = lyricsArr;
    }, [time, playing, lyricsArr]);



    return (
        <>
            <div>
                <Player
                    audioSrc={currentFile?.getTrackURL()!}
                    imgSrc={currentFile?.getImageURL()!}
                    info={currentFile?.getTrackInfo()!}
                    playing={playing}
                    time={time}
                    duration={duration}
                    volume={volume}
                    controls={playerControls}
                    handleProgress={handleProgress}
                >
                </Player>
            </div>
            {
                mode === Mode.SYNC &&
                // <Table lyricsArr={lyricsArr}></Table>
                <TableDiv
                    lyricsArr={lyricsArr}
                    updateLyricArr={setLyricsArr}
                    currentTime={time}
                ></TableDiv>

            }
            {
                mode === Mode.TEST &&
                <LyricTest lyricsArr={lyricsArr} currentTime={time} ></LyricTest>
            }

            <div className="flex justify-between items-center gap-4">
                {
                    mode === Mode.TEST &&
                    <Button clickHandler={closeTestMode} text="Close" disabled={false}></Button>
                }
                <div>
                    {
                        mode === Mode.SYNC &&
                        <Button clickHandler={openTestMode} text="Test Lyrics" disabled={false} ></Button>
                    }
                </div>
                <div className="flex gap-4">
                    {
                        mode === Mode.SYNC &&
                        <>
                            <Button text="Reset" clickHandler={resetLyrics} disabled={false} className="bg-rose-600 hover:bg-rose-500"></Button>
                            <Button clickHandler={saveChanges} text="Save & Close" disabled={false} className="bg-green-600 hover:bg-green-500"></Button>
                        </>
                    }
                </div>
            </div>
        </>
    )
}