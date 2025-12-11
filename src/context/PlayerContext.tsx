import { createContext, useContext, useRef, useState, type RefObject } from "react";

interface PlayerGlobalState {
    playerTime: number;
    setPlayerTime: (currentTime: number) => void;
    playerState: PlayingState;
    setPlayerState: (state: PlayingState) => void;
    playerMode: PlayerMode;
    //
    setPlayerMode: (mode: PlayerMode) => void;
    playerRunning: boolean;
    setPlayerRun: (play: boolean) => void;
    playerEnded: boolean;
    setPlayerEnd: (ended: boolean) => void;
    //
    playerTrackDuration: RefObject<number>;
}

export enum PlayingState {
    PLAYING = "playing",
    PAUSED = "paused",
}
export enum PlayerMode {
    PLAYER = "player",
    EDIT = "edit",
    TEST = "test",
}



//context
const PlayerContext = createContext<PlayerGlobalState | null>(null);

//provider
const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
    // state vars old
    const [playerState, setPlayerStated] = useState(PlayingState.PAUSED);
    const [playerMode, setPlayerModed] = useState<PlayerMode>(PlayerMode.EDIT);
    // state vars new
    const [playerTime, setPlayerTimeState] = useState(0);
    const [playerRunning, setPlayerRunning] = useState(false);
    const [playerEnded, setPlayerEnded] = useState(false);
    // refs
    const playerTrackDuration = useRef(0);
    // handlers
    const setPlayerTime = (currentTime: number) => setPlayerTimeState(currentTime);
    const setPlayerState = (state: PlayingState) => setPlayerStated(state);
    const setPlayerMode = (mode: PlayerMode) => setPlayerModed(mode);
    const setPlayerRun = (play: boolean) => setPlayerRunning(play);
    const setPlayerEnd = (ended: boolean) => setPlayerEnded(ended);
    //data
    const data: PlayerGlobalState = {
        playerTime, setPlayerTime,
        playerState, setPlayerState,
        playerMode, setPlayerMode,
        playerRunning, setPlayerRun,
        playerEnded, setPlayerEnd,
        playerTrackDuration
    };
    //
    return (
        <PlayerContext.Provider value={data} >
            {children}
        </PlayerContext.Provider >
    )
};

export const getPlayerContext = () => {
    const obj = useContext(PlayerContext);
    if (!obj) { throw new Error("useGetComplexObject must be used within a Provider") };
    return obj;
}

export default PlayerContext;
export { PlayerProvider };