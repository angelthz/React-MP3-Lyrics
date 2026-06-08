import { ArrowDownIcon, ArrowUpIcon, MinusIcon, PlusIcon, SaveIcon, Trash2Icon, XIcon } from "lucide-react";
import { type LyricLine } from "../../utils/Lyric-Utils";

import type React from "react";
import { useState } from "react";
import { TimeUtils } from "../../utils/TimeUtils";


const styles = {
    timeRow: `
        flex justify-evenly items-center w-[20%] md:w-[20%] text-lg 
    `,
    lyricRow: `
        flex-col w-[45%] md:w-[60%] flex justify-center items-center border-x border-light-border dark:border-dark-border p-2.5
    `,
    buttonsRow: `
        w-[35%] md:w-[20%] flex justify-evenly items-center
    `,
    button: `
        w-[24px] h-[24px] flex justify-center items-center cursor-pointer
    `,
    svg: `
        w-[18px] stroke-[2.5]
        stroke-current
        hover:opacity-50
        transition-opacity duration-300
    `,
    input: `
        w-[90%] px-4 text-lg text-center
        rounded-md
        bg-main-light-600 dark:bg-main-dark-400
        border-2 border-main-400 dark:border-main-600 
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-400/50 focus:dark:outline-main-600/50
        transition-[outline] duration-300 ease-in-out
        font-semibold 
        placeholder:font-semibold placeholder:opacity-50
        placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
        text-[#333333] dark:text-[#cccccc]
    `
};

interface Props {
    lyric: LyricLine;
    handleCloseButton: () => void;
    handleDecButton: () => void;
    handleIncButton: () => void;
    handleChangeInput: (e: React.ChangeEvent) => void;
    handleAddRowUp: () => void;
    handleAddRowDown: () => void;
    handleDeleteButton: () => void;
    handleSaveButton: () => void;
}

export default function RowMenu(props: Props) {


    return (
        <>
            <div className={styles.timeRow}>
                <button className={styles.button} onClick={props.handleDecButton}>
                    <MinusIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
                <span>[{TimeUtils.toFullTMS(props.lyric.tms)}]</span>
                <button className={styles.button} onClick={props.handleIncButton}>
                    <PlusIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
            </div>
            <div className={styles.lyricRow}>
                <input onChange={props.handleChangeInput} className={styles.input} type="text" name="" id="lyric" value={props.lyric.text} />
            </div>
            <div className={styles.buttonsRow}>
                <button onClick={props.handleCloseButton} className={styles.button}>
                    <XIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
                <button className={styles.button} onClick={props.handleDeleteButton}>
                    <Trash2Icon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
                <button className={styles.button} onClick={props.handleAddRowDown}>
                    <ArrowDownIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
                <button className={styles.button} onClick={props.handleAddRowUp}>
                    <ArrowUpIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
                <button className={styles.button} onClick={props.handleSaveButton}>
                    <SaveIcon width={18} strokeWidth={2.5} className={styles.svg} />
                </button>
            </div>
        </>
    )
}


