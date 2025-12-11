import { Time } from "./Time";

export interface LyricLine {
    id: string;
    tms: number;
    text: string;
    sync: boolean;
    edit: boolean;
}

export const LyricUtils = {
    spliteLyric: (lyrics: string) => {
        let splitedText = lyrics.split("\n");
        let result: LyricLine[] = [];

        splitedText.forEach((line, idx) => {

            let id = LyricUtils.genId();

            if (line.match(/\[\d+:\d+.\d+\]/)) {
                let extractedText = line.slice(line.indexOf(" ") + 1);
                let timestamp = line.slice(0, line.indexOf(" "));

                result.push({
                    id,
                    tms: Time.parse(timestamp),
                    text: extractedText === "" ? " " : extractedText,
                    sync: true,
                    edit: false
                });
            }
            else {
                result.push({
                    id,
                    tms: 0,
                    text: line === "" ? " " : line,
                    sync: false,
                    edit: false
                })
            }
        })

        return result;
    },
    genId: (length = 6) => {
        return Math.random().toString(36).substring(2, length + 2);
    },
}