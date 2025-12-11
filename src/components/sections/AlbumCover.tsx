import { ImagePlusIcon } from "lucide-react";
import { useEffect, } from "react";
import { ReadAs } from "../../hooks/useFileReader";
import { getCurrentFileContext } from "../../context/FileUploaderContext";
import useFileUpload from "../../hooks/useFileUpload";

interface Props {
    setData: (buffer: ArrayBuffer | null) => void;
}

function dataURLtoArrayBuffer(dataURL: string) {
    // 1. Extract the base64 part of the Data URL
    const base64String = dataURL.split(',')[1];

    // 2. Decode the base64 string into a binary string
    const binaryString = atob(base64String);

    // 3. Create an ArrayBuffer of the appropriate size
    const arrayBuffer = new ArrayBuffer(binaryString.length);

    // 4. Create a Uint8Array view of the ArrayBuffer
    const uint8Array = new Uint8Array(arrayBuffer);

    // 5. Populate the Uint8Array with the byte values from the binary string
    for (let i = 0; i < binaryString.length; i++) {
        uint8Array[i] = binaryString.charCodeAt(i);
    }

    return arrayBuffer;
}

export default function AlbumCover(props: Props) {
    const { currentFile } = getCurrentFileContext();
    const { fileData, updateFile, handleChange } = useFileUpload(ReadAs.DATA_URL);

    useEffect(() => {
        if (currentFile)
            updateFile(currentFile.getImageURL())
        else
            updateFile(null);
    }, [currentFile]);

    useEffect(() => {
        // console.debug(fileData)
        if (fileData?.toString().includes("data:image")) {
            let buffer = dataURLtoArrayBuffer(fileData as string);
            props.setData(buffer);
        }
        else
            props.setData(null);
    }, [fileData]);

    return (
        <div className="album-container my-6">
            <div
                className="
                relative
                mx-auto w-[320px] h-[320px] 
                flex justify-center place-items-center
                rounded-lg
                bg-main-light-400 dark:bg-main-dark-600
                p-2
            ">
                {fileData ? <img className="rounded-lg" src={fileData as string} alt="" /> :
                    <ImagePlusIcon width={90} height={90} className="stroke-current" />
                }
                <div className="absolute start-0 top-0 end-0 bottom-0">
                    <label
                        htmlFor="cover-input"
                        className={`
                            w-full h-full flex justify-center items-center 
                            hover:bg-main-dark-100/50
                            has-focus:bg-main-dark-100/50
                            cursor-pointer 
                            rounded-lg
                            border-2 border-light-border  dark:border-dark-border
                            outline-2 outline-offset-2 outline-transparent
                            has-focus:outline-main-400/50 has-focus:dark:outline-main-600/50
                            has-focus:border-main-400 has-focus:dark:border-main-600
                            transition-color duration-300
                            group
                            `}
                    >
                        <input
                            type="file"
                            onChange={handleChange}
                            id="cover-input"
                            className={"w-0 h-0 peer"}
                            accept=".jpg,.jpeg,.png"
                        >
                        </input>
                        <ImagePlusIcon width={90} height={90} className=
                            "stroke-woodsmoke-100 opacity-0 group-hover:opacity-100 peer-focus:opacity-100 transition-opacity duration-300" />
                    </label>
                </div>
            </div>
        </div>

    );
}