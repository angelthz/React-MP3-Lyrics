import { useEffect, useRef, useState } from "react";
import type { LyricLine } from "../../utils/Lyric-Utils";
import { Music2Icon } from "lucide-react";
import { logger } from "../../utils/Logger";


interface Props {
    currentTime: number;
    lyricsArr: LyricLine[];
}
const className = "flex justify-center font-semibold text-3xl text-center leading-normal transition-all duration-300";


interface LyricLiProps {
    activeId: string;
    rowId: string;
    lyric: LyricLine;
    handleScroll: (rowOffsetTop: number, rowOffsetHeight: number) => void;
}

function LyricLi({ lyric, handleScroll, activeId, rowId }: LyricLiProps) {
    const [isActive, setIsActive] = useState(false);
    const rowRef = useRef(null);

    useEffect(() => {
        let row = rowRef.current! as HTMLElement;
        if (activeId === rowId) {
            logger.log("active: ", lyric.text, activeId, rowId)
            setIsActive(true);
            handleScroll(row.offsetTop, row.offsetHeight);
        }
        else
            setIsActive(false);
    }, [activeId])

    return (
        <li ref={rowRef} className={`${isActive && "text-main-500 dark:text-main-600 text-4xl"} ${className}`}>
            {
                lyric.text === " " ?
                    <><Music2Icon width={22} strokeWidth={3} /> <Music2Icon width={22} strokeWidth={3} /> <Music2Icon width={22} strokeWidth={3} /> </> :
                    lyric.text
            }

        </li>
    )
}

export default function LyricTest({ lyricsArr, currentTime }: Props) {
    const containerRef = useRef(null);
    const [activeLyric, setActiveLyric] = useState("");

    useEffect(() => {
        let cur = currentTime;
        let res = lyricsArr.find(lyric => (Math.round(lyric.tms) == Math.round(cur)));
        if (res) {
            logger.log("find at:  ", res.tms, cur)
            setActiveLyric(res.id);
        }
    }, [currentTime]);

    const handleScroll = (rowOffsetTop: number, rowOffsetHeight: number) => {
        let container = containerRef.current;
        if (container) {
            let containerOffset = (container as HTMLElement).offsetHeight;
            let scrollTo = rowOffsetTop - containerOffset / 2 + rowOffsetHeight / 2;
            (container as HTMLElement).scrollTo(0, scrollTo);
        }
    };

    return (
        <div ref={containerRef} className="lyric-test w-full h-[65%] my-2 overflow-y-scroll text-light-text/70 dark:text-dark-text/50 scroll-smooth ">
            <div className="relative ">
                <ul className="scroll-smooth">
                    {lyricsArr.map(lyric => <LyricLi activeId={activeLyric} rowId={lyric.id} lyric={lyric} handleScroll={handleScroll}></LyricLi>)}
                </ul>
            </div>
        </div>
    )
}