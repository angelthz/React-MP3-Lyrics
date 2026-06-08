import { ArrowUpIcon, Upload } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { MP3Tags } from "../../utils/MP3Tags";
import { getCurrentFileContext } from "../../context/FileUploaderContext";
import useFileUpload, { ReadAs } from "../../hooks/useFileUpload";
import useGoTop from "../../hooks/useGoTop";
import { logger } from "../../utils/Logger";


const styles = {
    goTopButton: `
        fixed z-10 bottom-10 right-6
        flex justify-center items-center
        w-12 aspect-square
        bg-main-600 hover:bg-main-500
        dark:bg-main-700 dark:hover:bg-main-600
        transition-colors duration-300
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-400/50 dark:focus:outline-main-600/50
        rounded-full 
        cursor-pointer
    `,
    goTopVisible: `
        translate-y-0 transition-transform duration-300
        `,
    goTopHidden: `
        translate-y-[250px] transition-transform duration-500
    `

};


export default function FileUploaderSection() {
    //context
    const { currentFile, updateCurrentFile } = getCurrentFileContext();

    const { fileData, handleChange, handleDrop, isDrag, updateDrag } = useFileUpload(ReadAs.ARRAY_BUFFER);

    const titleRef = useRef<HTMLHeadingElement>(null);
    const { goTopVisible, goTopRef } = useGoTop<HTMLLabelElement>();

    const handleDragEnter = (event: React.DragEvent) => {
        event.preventDefault()
        logger.log(event.type)
        updateDrag(true);
    };
    const handleDragExit = (event: React.DragEvent) => {
        event.preventDefault()
        logger.log(event.type)
        updateDrag(false);
    };

    useEffect(() => {
        if (fileData) {
            const mp3 = new MP3Tags(fileData);
            logger.log(mp3);
            updateCurrentFile(mp3);
        }
    }, [fileData]);

    const goTopHandler = () => {
        // titleRef.current?.scrollIntoView();
        document.querySelector("header")?.scrollIntoView();
    };

    return (
        <section className="w-full h-[calc(100vh-6rem)] flex flex-col justify-center place-items-center p-6">
            <h1 ref={titleRef} className="text-5xl font-semibold my-4">MP3 Tags & Lyrics Editor</h1>
            <p className="my-4 font-medium">A user-friendly tool to edit tags, fetch synced lyrics, or modify the lyrics of your MP3 files.</p>

            <label
                ref={goTopRef}
                className={`
                md:w-[65%] h-[80%] 
                flex flex-col gap-4 justify-center place-items-center
                bg-main-light-600 dark:bg-main-dark-400
                border-2 border-light-border  dark:border-dark-border hover:border-main-400 hover:dark:border-main-600
                hover:shadow-lg shadow-stone-600/30 hover:dark:shadow-stone-500/15
                rounded-lg 
                
                cursor-pointer select-none
                outline-2 outline-offset-2 outline-transparent
                has-focus:outline-main-400/50 has-focus:dark:outline-main-600/50
                has-focus:border-main-400 has-focus:dark:border-main-600
                transition-color duration-500
                ${isDrag ? "border-main-400 dark:border-main-600 shadow-lg shadow-stone-600/15" : ""}`}
                onDragOver={handleDragEnter}
                onDragLeave={handleDragExit}
                onDrop={handleDrop}
                htmlFor="file-upload"
            >
                <input
                    type="file"
                    name="audio"
                    id="file-upload"
                    className="w-0 h-0"
                    onChange={handleChange}
                    multiple={false}
                    accept=".mp3"

                />
                <i>
                    <Upload size={128} pointerEvents={"none"}></Upload>
                </i>
                <span className="text-2xl text-center whitespace-pre-wrap font-medium">
                    Click here to upload your files or Drag and drop your files here.
                </span>
            </label>
            <button
                aria-label="Go To Top of Page"
                onClick={goTopHandler}
                className={`${goTopVisible ? styles.goTopHidden : styles.goTopVisible} ${styles.goTopButton}`}>
                <ArrowUpIcon width={24} className="stroke-[2.5] stroke-white"></ArrowUpIcon>
            </button>
        </section>
    )
}
