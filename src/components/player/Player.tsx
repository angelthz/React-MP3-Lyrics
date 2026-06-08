import { DiscAlbumIcon, FastForwardIcon, PauseIcon, PlayIcon, RewindIcon, RotateCwIcon, Volume2Icon, VolumeOffIcon } from "lucide-react";
import { type PlayerControls } from "../../hooks/useAudioPlayer";

import ControlButton from "./ControlButton";
import PlayerButton from "./PlayButton";

import type { TagsDTO } from "../../utils/MP3Tags";
import { TimeUtils } from "../../utils/TimeUtils";


interface Props {
    audioSrc: string;
    imgSrc: string;
    info: TagsDTO;
    playing: boolean;
    time: number;
    duration: number;
    volume: number;
    controls: PlayerControls;
    handleProgress: (e: React.ChangeEvent) => void;
}

export default function Player(props: Props) {
    return (
        <div className="">
            <div className="player-info flex justify-center place-items-center gap-4 my-2">
                <div className="album-img w-[60px] h-auto">
                    {
                        props.imgSrc !== "" ? <img src={props.imgSrc} alt="" className="rounded-sm " /> : <DiscAlbumIcon className="" width={40} height={40}></DiscAlbumIcon>
                    }
                </div>
                <div className="track-meta font-semibold">
                    <h4 className="">{props.info.title}</h4>
                    <div className="flex gap-3">
                        <span className="">{props.info.artist}</span>
                        <span className="">{props.info.album}</span>
                    </div>
                </div>
            </div>
            <div className="player-progress w-[90%] mx-auto my-2 py-2 relative font-semibold select-none">
                <span className="current-time absolute start-0 -bottom-6">{TimeUtils.toShortTMS(props.time)}</span>
                <input
                    tabIndex={-1}
                    onChange={props.handleProgress}
                    step={"any"} id="default-range"
                    type="range"
                    min={0}
                    max={Math.round(props.duration)}
                    value={props.time}
                    style={{ "--ellapsed-percent": `${((props.time * 100) / props.duration)}%` } as React.CSSProperties}
                    className="
                        block
                        w-full h-[3px] mx-auto
                        rounded-lg appearance-none cursor-pointer
                " />
                <span className="elapsed-time absolute end-0 -bottom-6">{TimeUtils.toShortTMS(props.duration)}</span>
            </div>
            <div className="player-controls flex justify-around my-3">
                <div className="left-controls flex justify-center place-items-center">
                    <ControlButton buttonHandler={props.controls.restart}>
                        <RotateCwIcon className="stroke-woodsmoke-900 dark:stroke-woodsmoke-300 stroke-2" />
                    </ControlButton>
                </div>
                <div className="mid-controls w-[50%] md:w-[25%] flex justify-center gap-5 place-items-center">
                    <ControlButton buttonHandler={props.controls.rewind}>
                        <RewindIcon className="stroke-woodsmoke-900 dark:stroke-woodsmoke-300 stroke-2" width={28} height={28} ></RewindIcon>
                    </ControlButton>
                    {
                        props.playing ?
                            <PlayerButton buttonHandler={props.controls.pause}>
                                <PauseIcon className="stroke-transparent fill-main-light-50" pointerEvents={"none"} width={32} height={32} />
                            </PlayerButton>
                            :
                            <PlayerButton buttonHandler={props.controls.play}>
                                <PlayIcon className="stroke-transparent fill-main-light-50" pointerEvents={"none"} width={32} height={32} />
                            </PlayerButton>
                    }
                    <ControlButton buttonHandler={props.controls.forward}>
                        <FastForwardIcon className="stroke-woodsmoke-900 dark:stroke-woodsmoke-300 stroke-2" width={28} height={28} ></FastForwardIcon>
                    </ControlButton>
                </div>
                <div className="right-controls flex justify-center place-items-center">
                    {
                        props.volume === 1 ?
                            <ControlButton buttonHandler={props.controls.mute}>
                                <Volume2Icon className="stroke-woodsmoke-900 dark:stroke-woodsmoke-300 stroke-2" />
                            </ControlButton>
                            :
                            <ControlButton buttonHandler={props.controls.unmute}>
                                <VolumeOffIcon className="stroke-woodsmoke-900 dark:stroke-woodsmoke-300 stroke-2" />
                            </ControlButton>

                    }
                </div>
            </div>
        </div>
    )
}