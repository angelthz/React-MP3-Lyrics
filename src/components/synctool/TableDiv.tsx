import { useRef, useState, type ReactNode } from "react"
import type { LyricLine } from "../../utils/Lyric-Utils";
import RowDiv from "./RowDiv";

interface Props {
    lyricsArr: LyricLine[];
    children?: ReactNode;
    currentTime: number;
    updateLyricArr: React.Dispatch<React.SetStateAction<LyricLine[]>>;
}

const styles = {
    container: `
        relative
        w-full h-[65%] my-2 
        bg-light-300 dark:bg-dark-900 
        rounded-md 
        border border-light-border dark:border-dark-border 
        overflow-y-scroll 
        scroll-smooth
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

            console.debug("scroll to");
            console.debug(rowOffsetHeight, rowOffsetHeight, containerOffset, scrollTo);

            (container as HTMLElement).scrollTo(0, scrollTo);
        }
    };



    return (
        <div ref={containerRef} className={styles.container}>
            <div className={styles.rowsContainer} >
                {
                    props.lyricsArr.map(ly => <RowDiv
                        lyric={ly}
                        handleScroll={handleScroll}
                        updateLyricArr={props.updateLyricArr}
                        isEdit={isEditing}
                        updateIsEdit={setIsEditing}
                        currentTime={props.currentTime}
                    >
                    </RowDiv>)
                }
            </div>
        </div>
    )
}