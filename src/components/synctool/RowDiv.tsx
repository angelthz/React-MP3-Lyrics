import { LyricUtils, type LyricLine } from "../../utils/Lyric-Utils";
import { useEffect, useRef, useState } from "react";
import RowMenu from "./RowMenu";
import RowContent from "./RowContent";

interface Props {
    lyric: LyricLine;
    handleScroll: (rowOffsetTop: number, rowOffsetHeight: number) => void;
    updateLyricArr: React.Dispatch<React.SetStateAction<LyricLine[]>>;
    isEdit: boolean;
    updateIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
    currentTime: number;
}

const styles = {
    rowContainer: `
        w-full 
        flex justify-center items-center 
        last-of-type:border-b-0 border-b border-light-border dark:border-dark-border
        transition-colors duration-500 ease-in-out
        text-lg text-light-text/70 dark:text-dark-text/50

    `,
    timeCol: `
        w-[20%] md:w-[20%] h-full flex justify-center items-center
    `,
    lyricCol: `
        w-[45%] md:w-[60%] flex justify-center items-center border-x
        border-light-border dark:border-dark-border
    `,
    controlsCol: `
        relative
        w-[35%] md:w-[20%] flex justify-evenly items-center
    `,
    button: `
     hover:bg-woodsmoke-100 dark:hover:bg-woodsmoke-900/50 transition-colors duration-300 ease-out cursor-pointer rounded-md
    `,
    activeRow: `
        bg-main-400 dark:bg-main-600
        text-main-light-400 dark:text-main-light-400
    `
};


export default function RowDiv(props: Props) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [rowLyric, setRowLyric] = useState(props.lyric);

    useEffect(() => {
        let row = rowRef.current! as HTMLElement;
        if (props.lyric.sync)
            props.handleScroll(row.offsetTop, row.offsetHeight);

    }, [props.lyric.sync]);

    useEffect(() => {
        setRowLyric(props.lyric);
    }, [props.lyric])

    const openEditMode = () => {
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, edit: true } : { ...ly, edit: false }));
    }
    const closeEditMode = () => {
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, edit: false } : ly));
    }

    const handleInput = (e: React.ChangeEvent) => {
        let value = (e.target as HTMLInputElement).value;
        console.debug(value)
        setRowLyric({ ...rowLyric, text: value });
    }

    const incTime = () => {
        setRowLyric({ ...rowLyric, tms: rowLyric.tms + 0.10 });
    }

    const decTime = () => {
        setRowLyric({ ...rowLyric, tms: rowLyric.tms - 0.10 });
    }

    const saveChanges = () => {
        props.updateLyricArr(prev => prev.map(ly => ly.id == props.lyric.id ? { ...rowLyric } : ly));
        closeEditMode();
    }

    const addRowUp = () => {
        props.updateLyricArr(prev => {
            let idx = prev.findIndex(ly => ly.id === rowLyric.id);
            let temp = [...prev];
            prev[idx].edit = true;
            temp.splice(idx, 0, { id: LyricUtils.genId(), text: " ", sync: false, tms: rowLyric.tms - 1, edit: false, })
            return temp;
        })
    }

    const addRowDown = () => {
        props.updateLyricArr(prev => {
            let idx = prev.findIndex(ly => ly.id === rowLyric.id);
            let temp = [...prev];
            temp.splice(idx + 1, 0, { id: LyricUtils.genId(), text: " ", sync: false, tms: rowLyric.tms + 1, edit: false, })
            return temp;
        })
    }

    const deleteRow = () => {
        props.updateLyricArr(prev => prev.filter(ly => ly.id !== rowLyric.id));
    }

    return (
        <>
            <div ref={rowRef} className={`${styles.rowContainer} ${props.lyric.sync && styles.activeRow}`}>
                {
                    props.lyric.edit ?
                        <RowMenu
                            lyric={rowLyric}
                            handleAddRowDown={addRowDown}
                            handleAddRowUp={addRowUp}
                            handleChangeInput={handleInput}
                            handleCloseButton={closeEditMode}
                            handleDecButton={decTime}
                            handleIncButton={incTime}
                            handleDeleteButton={deleteRow}
                            handleSaveButton={saveChanges}
                        ></RowMenu> :
                        <RowContent
                            lyric={props.lyric}
                            updateLyricArr={props.updateLyricArr}
                            openEdit={openEditMode}
                            currentTime={props.currentTime}
                        ></RowContent>
                }
            </div>
        </>
    )
}