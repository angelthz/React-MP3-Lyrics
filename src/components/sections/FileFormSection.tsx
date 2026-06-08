import { useEffect, useRef, useState } from "react";
import TrackForm from "./TrackForm";
import { getCurrentFileContext } from "../../context/FileUploaderContext";
import LyricsForm from "./LyricsForm";
import SyncTool from "../synctool/SyncTool";
import AlbumCover from "./AlbumCover";

import Modal from "../modal/Modal";
import useModal from "../../hooks/useModal";
import Button from "../controls/Button";
import type { TagsDTO } from "../../utils/MP3Tags";
import { TimeUtils } from "../../utils/TimeUtils";
import { logger } from "../../utils/Logger";



interface Lyrics {
    plain: string;
    sync: string;
}

const initForm = {
    title: "",
    artist: "",
    album: "",
    year: "",
    number: "",
    genre: "",
    composer: "",
    comments: "",
};

export default function FileFormSection() {
    //context
    const { currentFile } = getCurrentFileContext();
    //state vars
    const [lyric, setLyric] = useState("");
    const [tags, setTags] = useState<TagsDTO>(initForm);
    const [cover, setCover] = useState<ArrayBuffer | null>(null);
    const [loading, setLoading] = useState(false);
    //refs
    const sectionRef = useRef<HTMLElement>(null);
    //custom hooks
    const { isModalOpen, anim, openModal, closeModal } = useModal();


    //handle save&download button
    const handleSaveButton = () => {
        setLoading(true);
        setTimeout(() => {
            currentFile?.setLyrics(lyric, "ENG", "Synced by antz");
            if (tags)
                currentFile?.setTags(tags);
            if (cover)
                currentFile?.setCoverArt(cover);
            currentFile?.save();

            let blob = new Blob([currentFile?.buffer], { type: "audio/mpeg" });
            let fileUrl = URL.createObjectURL(blob);
            let downloadLink = document.createElement("a");
            downloadLink.href = fileUrl;
            downloadLink.download = `${currentFile?.getTitle()}-${currentFile?.getAlbum()}.mp3`;
            downloadLink.click();
            URL.revokeObjectURL(fileUrl);
            setLoading(false);
        }, 200);
    };

    //set
    const updateTextLyric = (text: string) => {
        setLyric(text);
    };

    const updateTags = (name: string, value: string) => {
        setTags({ ...tags, [name]: value });
    };

    const updateCover = (buffer: ArrayBuffer | null) => {
        setCover(buffer);
    };

    //if currente file change setup
    useEffect(() => {
        // //if file has lyrics init the form with them
        if (currentFile) {
            if (currentFile.getSyncLyrics().data)
                setLyric(currentFile.getSyncLyrics().data.map(ly => `[${TimeUtils.toFullTMS(ly.time / 1000)}] ${ly.line}`).join("\n"))
            else if (currentFile.getPlainLyrics().text)
                setLyric(currentFile.getPlainLyrics().text)
            logger.log("tags: ", currentFile.getTrackInfo())
            setTags(currentFile.getTrackInfo());
        }
        sectionRef.current?.scrollIntoView()
    }, [currentFile]);


    if (currentFile)
        return (
            <section ref={sectionRef}
                className={`
                    w-full md:max-w-[840px] mx-auto my-12 mb-6 
                    bg-main-light-600 dark:bg-main-dark-400 border-2 
                    border-light-border dark:border-dark-border 
                    rounded-lg 
                    scroll-m-[24px]`}>
                <div className="
                    header-container 
                    p-5 border-b-2
                    border-light-border dark:border-dark-border">
                    <h3 className="text-center text-3xl font-semibold">Editor</h3>
                </div>

                <AlbumCover setData={updateCover}></AlbumCover>

                <div className="form-container px-10">
                    <TrackForm
                        tags={tags} updateTags={updateTags}
                        lyric={lyric} updateLyric={updateTextLyric} ></TrackForm>
                </div>

                <div className="px-10">
                    <LyricsForm lyric={lyric} updateLyric={updateTextLyric}></LyricsForm>
                </div>
                <div className="px-10">
                    <Modal
                        modalTitle="Sync Tool"
                        buttonTitle="Launch Sync Tool" clickable={lyric !== "" ? false : true}
                        isModalOpen={isModalOpen} openModal={openModal} closeModal={closeModal}
                        anim={anim}
                    >
                        <SyncTool lyricText={lyric} updateTextLyric={updateTextLyric} closeModal={closeModal}></SyncTool>
                    </Modal>
                </div>
                <div className="flex justify-center items-center border-t border-light-border dark:border-dark-border p-4">
                    <Button text="Save Changes & Download" clickHandler={handleSaveButton} isLoading={loading}></Button>
                </div>
            </section >
        );
}



