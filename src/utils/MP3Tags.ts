// import { JPEG_IMG } from "../consts/MIME_Types.js";
// import { downloader } from "./FileDownloader.js";
import MP3Tag from "mp3tag.js";
import type { Comm, Sylt, Uslt } from "../types/Mp3TagsType";
import { LyricUtils } from "./Lyric-Utils";
import type { MP3TagAPICFrame } from "mp3tag.js/types/id3v2/frames";



export interface TrackMinInfo {
    "track-name": string;
    "artist-name": string;
    "album-name": string;
}
export interface TrackFullInfo {

}

export interface TagsDTO {
    title: string;
    artist: string;
    album: string;
    year?: string;
    number?: string;
    genre?: string;
    composer?: string;
    comments?: string;
}

// export interface TrackInfo extends TrackDTO {
//     image?: string | ArrayBuffer;
//     lyrics?: LyricLine[];
// }

export class MP3Tags extends MP3Tag {
    private audioURL: string;
    private imageURL: string;

    constructor(mp3ArrayBuffer: ArrayBuffer | string) {
        super(mp3ArrayBuffer, false);
        this.read();
        this.audioURL = "";
        this.imageURL = "";
    }

    /**
     * Get Mp3 basic info
     * @returns TrackDTO
     */
    public getTrackInfo(): TagsDTO {
        return {
            title: this.getTitle(),
            artist: this.getArtist(),
            album: this.getAlbum(),
            year: this.getReleaseYear(),
            number: this.getTrackNumber(),
            genre: this.getGenre(),
            composer: this.getComposer(),
            comments: this.getComments()
        }
    }

    public setTags(trackInfo: TagsDTO): void {
        // console.debug("starting to re-write mp3 metadata")
        this.setTitle(trackInfo.title);
        this.setAlbum(trackInfo.album);
        this.setArtist(trackInfo.artist);
        if (trackInfo.year)
            this.setReleaseYear(trackInfo.year);
        if (trackInfo.number)
            this.setTrackNumber(trackInfo.number);
        if (trackInfo.genre)
            this.setGenre(trackInfo.genre)
        if (trackInfo.composer)
            this.setComposer(trackInfo.composer);
        if (trackInfo.comments !== undefined)
            this.setComments(trackInfo.comments);
        // this.save();
        // console.debug("metadata re-writtng succesfully")
    }


    public setLyrics(lyrics: string, lang: string, desc: string): void {
        let lyricsArr = LyricUtils.spliteLyric(lyrics);
        console.debug("re-writing lyrics")
        console.debug(lyricsArr)
        if (lyricsArr.every(lyric => lyric.sync)) {
            let syncLyrics: Sylt = {
                language: lang,
                format: 2,
                type: 1,
                descriptor: desc,
                data: lyricsArr.map(ly => ({ line: ly.text, time: ly.tms * 1000 })),
                lyrics: lyrics
            }
            this.setSyncLyrics(syncLyrics);
        }
        if (lyricsArr.every(lyric => lyric.text)) {
            let plainLyrics: Uslt = {
                language: lang,
                descriptor: desc,
                text: lyricsArr.map(ly => ly.text).join("\n")
            }
            this.setPlainLyrics(plainLyrics);
        }

        // this.save();
        // console.debug("re-writing lyrics")
    }

    //GETTERS
    public getArtist() {
        if (this.tags.v2 && this.tags.v2.TPE1)
            return this.tags.v2.TPE1;
        else
            return "";
        // return this.tags.v2 ? this.tags.v2.TPE1 : "";
    }

    public getAlbum() {
        if (this.tags.v2 && this.tags.v2.TALB)
            return this.tags.v2.TALB;
        else
            return "";
    }

    public getTitle() {
        if (this.tags.v2 && this.tags.v2.TIT2)
            return this.tags.v2.TIT2;
        else
            return "";
    }

    public getTrackNumber() {
        if (this.tags.v2 && this.tags.v2.TRCK)
            return this.tags.v2.TRCK;
        else
            return "";
    }

    public getGenre() {
        if (this.tags.v2 && this.tags.v2.TCON)
            return this.tags.v2.TCON;
        else
            return "";
    }

    public getSyncLyrics(): Sylt {
        if (this.tags.v2 && this.tags.v2.SYLT) {
            return this.tags.v2.SYLT[0] as Sylt;
        }
        else
            return { data: [], descriptor: "empty", format: 2, language: "", lyrics: "", type: 1 };
    }

    public getPlainLyrics(): Uslt {
        if (this.tags.v2 && this.tags.v2.USLT) {
            console.log(this.tags)
            return this.tags.v2.USLT[0];
        }
        else
            return { language: "", descriptor: "", text: "" };
        // return null;
    }

    public getReleaseYear() {
        if (this.tags.v2 && this.tags.v2.TYER)
            return this.tags.v2.TYER;
        else
            return "";
    }

    public getTrackURL(): string {
        try {
            if (this.audioURL === "" && this.tags.v2) {
                let blob = new Blob([this.buffer], { type: "audio/mpeg" });
                this.audioURL = URL.createObjectURL(blob);
            }
            return this.audioURL;
        } catch (err) {
            console.error("Error getting the Audio URL: ", err);
            return "";
        }
    }

    public getImageURL(): string {
        try {
            if (this.imageURL === "" && this.tags.v2 && this.tags.v2.APIC) {
                let imgUint8Array = new Uint8Array(this.tags.v2.APIC[0].data);
                let blob = new Blob([imgUint8Array], { type: "image/jpeg" });
                this.imageURL = URL.createObjectURL(blob);
            }
            return this.imageURL;
        } catch (err) {
            console.error("Error getting the Album url", err);
            return "";
        }
    }


    //
    public getComposer(): string {
        if (this.tags.v2 && this.tags.v2.TEXT)
            return this.tags.v2.TEXT;
        else
            return "";
    }

    public getComments(): string {
        if (this.tags.v2 && this.tags.v2.COMM && this.tags.v2.COMM.length > 0)
            return this.tags.v2.COMM[0].text;
        else
            return "";
    }

    //SETTERS

    public setArtist(artist: string) {
        if (this.tags.v2)
            this.tags.v2.TPE1 = artist;
    }

    public setAlbum(album: string) {
        if (this.tags.v2)
            this.tags.v2.TALB = album;
    }

    public setTitle(song: string) {
        if (this.tags.v2)
            this.tags.v2.TIT2 = song;
    }

    public setTrackNumber(number: string) {
        if (this.tags.v2)
            this.tags.v2.TRCK = number;
    }

    public setGenre(genre: string) {
        if (this.tags.v2)
            this.tags.v2.TCON = genre;
    }

    public setReleaseYear(year: string) {
        if (this.tags.v2)
            this.tags.v2.TYER = year;
    }

    public setSyncLyrics(lyricsData: Sylt) {
        if (this.tags.v2 && this.tags.v2)
            this.tags.v2.SYLT = [lyricsData];
    }

    public setPlainLyrics(lyricsData: Uslt) {
        if (this.tags.v2 && this.tags.v2.USLT)
            this.tags.v2.USLT = [lyricsData];
    }

    public setComposer(composer: string) {
        if (this.tags.v2)
            this.tags.v2.TEXT = composer;
    }

    public setComments(comment: string) {
        let comm = { language: "eng", descriptor: "my comment", text: comment };
        console.debug("comment: ", comm)
        if (this.tags.v2 && this.tags.v2.COMM)
            this.tags.v2.COMM = [comm];
    }

    public setCoverArt(imgBuffer: ArrayBuffer): boolean {
        //todo: implement set image from arraybuffer
        try {
            let d = new Uint8Array(imgBuffer);
            let cover = {
                format: "image/jpeg",
                type: 3,
                description: "",
                data: [...d],
            }
            if (this.tags.v2)
                this.tags.v2!.APIC = [cover];

            // this.save();

            return true;
        } catch (err) {
            return false;
        }
    }


    //special methods
    public getBuffer() {
        return [this.buffer];
    }

    public dispose(): void {
        URL.revokeObjectURL(this.audioURL);
        URL.revokeObjectURL(this.imageURL);
    }

}