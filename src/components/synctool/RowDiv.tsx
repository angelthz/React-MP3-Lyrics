import { LyricUtils, type LyricLine } from "../../utils/Lyric-Utils";
import { useEffect, useRef, useState } from "react";
import RowMenu from "./RowMenu";
import RowContent from "./RowContent";
import { logger } from "../../utils/Logger";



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
    `,
    disabled: `
        opacity-50 pointer-events-none cursor-none
    `
};


export default function RowDiv(props: Props) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [rowLyric, setRowLyric] = useState<LyricLine>(props.lyric);




    const scrollToRow = () => {
        let row = rowRef.current! as HTMLElement;
        // logger.log("scroll by: ", rowLyric.id + " " + rowLyric.text)
        props.handleScroll(row.offsetTop, row.offsetHeight);
    }

    const openEditMode = () => {
        // props.updateIsEdit(true);
        scrollToRow();
        // (rowRef.current as HTMLElement).scrollIntoView();
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, edit: true } : { ...ly, edit: false }));
    }
    const closeEditMode = () => {
        props.updateIsEdit(false);
        props.updateLyricArr(prev => prev.map(ly => ly.id === props.lyric.id ? { ...ly, edit: false } : ly));
    }

    const handleInput = (e: React.ChangeEvent) => {
        let value = (e.target as HTMLInputElement).value;
        logger.log(value)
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
        scrollToRow();
        if (rowLyric.down < 1) {
            props.updateLyricArr(prev => {
                let idx = prev.findIndex(ly => ly.id === rowLyric.id);
                return [
                    ...prev.slice(0, idx),
                    { id: LyricUtils.genId(), text: " ", sync: false, tms: rowLyric.tms, edit: false, up: 0, down: 0, latest: false },
                    ...prev.slice(idx)
                ]
            });
        }

    }

    const addRowDown = () => {
        scrollToRow();
        // setIsNew(true);
        if (rowLyric.down < 1) {

            props.updateLyricArr(prev => {
                let idx = prev.findIndex(ly => ly.id === rowLyric.id);
                let temp = [...prev];
                // temp[idx] = { ...temp[idx], down: 1 }
                temp.splice(idx + 1, 0, { id: LyricUtils.genId(), text: " ", sync: false, tms: rowLyric.tms, edit: false, up: 0, down: 0, latest: false })
                return temp;
            })
        }

    }

    const deleteRow = () => {
        // setIsNew(true);
        props.updateLyricArr(prev => prev.filter(ly => ly.id !== rowLyric.id));
    }




    useEffect(() => {
        logger.log("scroll by: ", rowLyric.id + " " + rowLyric.text)
        if (props.lyric.latest)
            scrollToRow();
    }, [props.lyric.latest]);

    // useEffect(() => {
    //     // if (props.lyric.edit)
    //     if (props.lyric.edit)
    //         scrollToRow();
    // }, [props.lyric.edit])
    // useEffect(() => {
    //     console.log("row first render")
    // }, [])

    useEffect(() => {
        setRowLyric(props.lyric);

    }, [props.lyric])



    return (
        <>
            <div ref={rowRef} className={`${styles.rowContainer} ${props.lyric.sync && styles.activeRow} `}>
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