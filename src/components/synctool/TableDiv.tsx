import { useEffect, useRef, useState, type ReactNode } from "react"
import { LyricUtils, type LyricLine } from "../../utils/Lyric-Utils";
import RowDiv from "./RowDiv";

interface Props {
    lyricsArr: LyricLine[];
    children?: ReactNode;
    currentTime: number;
    isPlaying: boolean;
    updateLyricArr: React.Dispatch<React.SetStateAction<LyricLine[]>>;
}


const styles = {
    container: `
        relative
        w-full h-[65%] my-2 
        bg-light-300 dark:bg-dark-900 
        rounded-md 
        border-2 border-light-border dark:border-dark-border 
        overflow-y-scroll 
        scroll-smooth 
        transition-colors duration-300 ease-in-out
    `,
    active: `
        border-main-400 dark:border-main-600
    `,
    rowsContainer: `
        font-semibold text-center
        bg-main-light-400 dark:bg-main-dark-600  
    `
};

export default function TableDiv(props: Props) {
    const containerRef = useRef(null);
    const [isEditing, setIsEditing] = useState(false);

    const handleScroll = (rowOffsetTop: number, rowOffsetHeight: number) => {
        let container = containerRef.current;
        if (container) {
            let containerOffset = (container as HTMLElement).offsetHeight;
            let scrollTo = rowOffsetTop - containerOffset / 2 + rowOffsetHeight / 2;
            (container as HTMLElement).scrollTo(0, scrollTo);
        }
    };

    return (
        <div ref={containerRef} className={`${styles.container} ${props.isPlaying && styles.active}`}>
            <div className={styles.rowsContainer} >
                {
                    props.lyricsArr.map(ly =>
                        <RowDiv
                            lyric={ly}
                            handleScroll={handleScroll}
                            updateLyricArr={props.updateLyricArr}
                            isEdit={isEditing}
                            updateIsEdit={setIsEditing}
                            currentTime={props.currentTime}
                        >
                        </RowDiv>
                    )
                }
            </div>
        </div>
    )
}