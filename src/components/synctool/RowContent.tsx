import { ClockPlusIcon, Music2Icon, SquarePenIcon } from "lucide-react";
import { Time } from "../../utils/Time";
import { type LyricLine } from "../../utils/Lyric-Utils";
import { ClockMinusIcon } from "../../icons/CustomIcons";



interface Props {
    lyric: LyricLine;
    updateLyricArr: React.Dispatch<React.SetStateAction<LyricLine[]>>;
    openEdit: () => void;
    currentTime: number;
}

const styles = {
    rowContainer: `
        flex justify-center items-center text-lg last-of-type:border-b-0 border-b border-light-border dark:border-dark-border
        transition-colors duration-300 ease-in-out
    `,
    timeCol: `
        w-[20%] md:w-[20%] h-full flex justify-center items-center
    `,
    lyricCol: `
        w-[45%] md:w-[60%] flex justify-center items-center border-x border-light-border dark:border-dark-border
    `,
    controlsCol: `
        relative
        w-[35%] md:w-[20%] flex justify-evenly items-center
    `,
    button: `
    
     hover:bg-woodsmoke-100 dark:hover:bg-woodsmoke-900/50 transition-colors duration-300 ease-out cursor-pointer rounded-md
    `,
    activeRow: `
        bg-main-900/50 dark:bg-main-500/90
        text-dark-text
    `,
    buttons: `
        w-[24px] h-[24px] flex justify-center items-center cursor-pointer
    `,
    svg: `
        w-[20px] stroke-[2.5]
        stroke-current
        hover:opacity-50
        transition-opacity duration-300
    `,
    disabled: `
        opacity-50 pointer-events-none cursor-none
    `
};


export default function RowContent(props: Props) {

    const addTMS = () => {
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, tms: props.currentTime, sync: true } : ly));
    }
    const removeTMS = () => {
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, tms: 0, sync: false } : ly));
    }

    return (
        <>
            <div className={styles.timeCol}>
                <span >[{Time.toFullTMS(props.lyric.tms)}]</span>
            </div>
            <div className={styles.lyricCol}>
                <span className="p-2.5">{props.lyric.text === " " ? <Music2Icon width={18} strokeWidth={3}></Music2Icon> : props.lyric.text}</span>
            </div>
            <div className={styles.controlsCol}>
                <button onClick={props.openEdit}
                    id={props.lyric.id} className={`${styles.buttons} ${props.lyric.edit && styles.disabled}`}>
                    <SquarePenIcon className={styles.svg} />
                </button>
                <button id={props.lyric.id} className={`${styles.buttons} ${props.lyric.edit && styles.disabled}`} onClick={removeTMS}>
                    <ClockMinusIcon className={styles.svg} />
                </button>
                <button id={props.lyric.id} className={`${styles.buttons} ${props.lyric.edit && styles.disabled}`} onClick={addTMS} >
                    <ClockPlusIcon className={styles.svg} />
                </button>
            </div>
        </>
    )
}