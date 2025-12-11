import { CircleQuestionMarkIcon, InfoIcon } from "lucide-react";
import { useEffect, useState } from "react";
import ToolTips from "../controls/ToolTips";


interface Props {
    lyric: string;
    updateLyric: (text: string) => void;
}


export default function LyricsForm(props: Props) {
    const [rows, setRows] = useState(5);

    const handleChange = (e: React.ChangeEvent) => {
        let target = e.target as HTMLTextAreaElement;
        props.updateLyric(target.value)
    };


    useEffect(() => {
        let rowsNum = props.lyric.split("\n").length;
        if (rowsNum < 5)
            setRows(5)
        else
            setRows(rowsNum);
    }, [props.lyric]);

    return (
        <>
            <div className="w-[90%] mx-auto my-6 py-2 relative">
                <div className="relative mb-4 flex justify-between items-center">
                    <label
                        htmlFor="track-lyrics"
                        className="text-md font-semibold block">
                        Lyrics
                    </label>
                    <ToolTips
                        text="If the lyrics search didn't return any results, write or copy/paste the lyrics into the box, and then launch the Sync Tool."
                        icon={CircleQuestionMarkIcon}
                    ></ToolTips>
                </div>
                <div className="relative">
                    <textarea
                        className="
                    block w-full mx-auto
                    bg-main-light-400 dark:bg-main-dark-600
                    p-8
                    rounded-md
                    text-[#333333] dark:text-[#cccccc]
                    placeholder:font-semibold placeholder:opacity-50
                    placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
                    font-semibold  text-xl leading-[1.6]
                    resize-none
                    border-2 border-light-border dark:border-dark-border
                    focus:border-main-400 focus:dark:border-main-600 
                    outline-2 outline-offset-2 outline-transparent
                    focus:outline-main-400/50 focus:dark:outline-main-600/50
                    transition-[outline] duration-300 ease-in-out
                    
                "
                        value={props.lyric}
                        rows={rows}
                        autoComplete="false"
                        name="track-lyrics"
                        id="track-lyrics"
                        placeholder="Lyrics"
                        onChange={handleChange}
                    />
                    {/* <button className="w-[24px] h-[24px] flex justify-center items-center absolute top-2.5 right-12">
                        <ClipboardIcon width={20} className="stroke-[#333333] dark:stroke-[#cccccc] opacity-50"></ClipboardIcon>
                    </button> */}
                    {/* <button className="w-[24px] h-[24px] flex justify-center items-center absolute top-2.5 right-20">
                        <DownloadIcon width={22}></DownloadIcon>
                    </button> */}
                </div>

            </div>
        </>
    )
}