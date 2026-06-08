import { useEffect, useState } from "react";
import { logger } from "../utils/Logger";

export enum ReadAs {
    ARRAY_BUFFER = 1,
    DATA_URL = 2,
    TEXT = 3
}



const useFileUpload = (type: ReadAs) => {
    const [fileData, setFileData] = useState<ArrayBuffer | string | null>(null);
    const [isDrag, setIsDrag] = useState(false);

    const fr = new FileReader();

    const readEnd = () => {
        logger.log("Read End: ");
        setFileData(fr.result);
    };

    const readFile = (file: File) => {
        //
        if (file) {
            fr.onloadend = readEnd;
            if (type === ReadAs.ARRAY_BUFFER)
                fr.readAsArrayBuffer(file);
            if (type === ReadAs.DATA_URL)
                fr.readAsDataURL(file);
            if (type == ReadAs.TEXT)
                fr.readAsText(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        readFile(e.dataTransfer.files[0]);
        setIsDrag(false);
    }

    const handleChange = (e: React.ChangeEvent) => {
        let target = e.target as HTMLInputElement;
        readFile(target.files![0]);
    };

    const updateFile = (file: ArrayBuffer | string | null) => {
        setFileData(file);
    }
    const updateDrag = (value: boolean) => setIsDrag(value);
    return {
        fileData,
        updateFile,
        handleChange,
        handleDrop,
        isDrag,
        updateDrag
    }
};


export default useFileUpload;