import InputText from "../form/InputText";
import InputSubmit from "../form/InputSubmit";
import { ArrowUpNarrowWideIcon, Calendar1Icon, ChevronsUpDownIcon, CircleUserIcon, Disc3Icon, InfoIcon, MessageSquareTextIcon, MusicIcon, UserPenIcon } from "lucide-react";
import { fetchFromLrcLib } from "../../utils/FetchLyric";
import InputToggle from "../form/InputToggle";
import InputNumber from "../form/InputNumber";
import InputEditableSelect from "../form/InputEditableSelect";
import type { TagsDTO } from "../../utils/MP3Tags";
import useFetchLyric from "../../hooks/useFetchLyric";
import { useState } from "react";
import Button from "../controls/Button";
import ToolTips from "../controls/ToolTips";
import MusicGenres from "../../data/Music-Genres.json";
import { logger } from "../../utils/Logger";



interface Props {
    tags: TagsDTO,
    lyric: string,
    updateLyric: (lyric: string) => void;
    updateTags: (name: string, value: string) => void;
}

export default function TrackForm(props: Props) {
    const [isVisible, setIsVisible] = useState(false);
    const { isLoading, fetchLyrics } = useFetchLyric(fetchFromLrcLib);

    const handleToggle = () => setIsVisible(prev => !prev);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let res = await fetchLyrics({
            title: props.tags.title,
            artist: props.tags.artist,
            album: props.tags.album
        });

        if (res) {
            if (res.syncedLyrics)
                props.updateLyric(res.syncedLyrics)
            else if (res.plainLyrics)
                props.updateLyric(res.plainLyrics)
        }
        else
            props.updateLyric("Lyrics Not Found")


        logger.log("request response: ", res)
    };

    const changeForm = (e: React.ChangeEvent) => {
        let target = e.target as HTMLTextAreaElement;
        props.updateTags(target.name, target.value);
    };

    return (
        <>
            <div className="w-[90%] mx-auto flex justify-end">
                <InputToggle changeHandler={handleToggle} id="full-form" name="full-form-toggle" text="Advanced Editor"></InputToggle>
            </div>
            <form onSubmit={handleSubmit} className="transition-[height] duration-200">
                <InputText name="title" id="track-name" label="Title" placeHolder="Name" required={true} value={props.tags.title} icon={MusicIcon} handleChange={changeForm}></InputText>
                <InputText name="artist" id="track-artist" label="Artist" placeHolder="Artist" required={true} icon={CircleUserIcon} value={props.tags.artist} handleChange={changeForm}></InputText>
                <InputText name="album" id="track-album" label="Album" placeHolder="Album" required={true} value={props.tags.album} icon={Disc3Icon} handleChange={changeForm}></InputText>
                {
                    isVisible &&
                    <>
                        <div className="w-[90%] mx-auto flex justify-between items-center">
                            <InputNumber name="year" id="track-year" label="Release Year" placeHolder="Year" min={0} max={2099} icon={Calendar1Icon} value={props.tags.year} handleChange={changeForm} ></InputNumber>
                            <InputNumber name="number" id="track-number" label="Track Number" placeHolder="Number" min={0} max={2099} icon={ArrowUpNarrowWideIcon} value={props.tags.number} handleChange={changeForm} ></InputNumber>
                            <InputEditableSelect options={MusicGenres.genres} required={false} value={props.tags.genre ? props.tags.genre : ""} id="track-genre" fieldName="genre" label="Genre" handleChange={props.updateTags}></InputEditableSelect>
                        </div>
                        <InputText name="composer" id="track-composer" label="Composer" placeHolder="Composer" value={props.tags.composer} icon={UserPenIcon} handleChange={changeForm}></InputText>
                        <InputText name="comments" id="track-comments" label="Comments" placeHolder="Comments" value={props.tags.comments} icon={MessageSquareTextIcon} handleChange={changeForm}></InputText>
                    </>
                }
                {/* <InputSubmit name="Search Lyrics" isLoading={isLoading}></InputSubmit> */}
                <div className="w-[90%] mx-auto my-4 flex justify-between relative">
                    <Button text="Search Lyrics" isLoading={isLoading}></Button>
                    <ToolTips
                        text="If you want to get the correct lyrics, make sure you enter the correct title, artist, and album name."
                        icon={InfoIcon}
                    ></ToolTips>
                </div>
            </form>
        </>
    )
}   