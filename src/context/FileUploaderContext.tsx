import { createContext, useContext, useState } from "react";
import { MP3Tags } from "../utils/MP3Tags";
import { logger } from "../utils/Logger";

interface CurrentFile {
    currentFile: MP3Tags | null;
    updateCurrentFile: (mp3: MP3Tags) => void;
}

//context
const CurrentFileContext = createContext<CurrentFile | null>(null);

//provider
const CurrentFileProvider = ({ children }: { children: React.ReactNode }) => {
    //global data
    const [currentFile, setCurrentFile] = useState<MP3Tags | null>(null);
    const updateCurrentFile = (mp3: MP3Tags) => setCurrentFile(mp3);
    // const handleCurrentFile = (mp3: SimpleTags) => setCurrentFile(mp3);
    //set global object
    const globalData: CurrentFile = { currentFile, updateCurrentFile };
    //
    return (
        <CurrentFileContext.Provider value={globalData}>
            {children}
        </CurrentFileContext.Provider>
    )
};
//call to get the curr context
const getCurrentFileContext = () => {
    try {
        const obj = useContext(CurrentFileContext);
        if (!obj) { throw new Error("useGetComplexObject must be used within a Provider") };
        return obj;
    } catch (err) {
        logger.error(err);
        return {
            currentFile: null,
            updateCurrentFile: () => { }
        };
    }
};

export default CurrentFileContext;
export { CurrentFileProvider, getCurrentFileContext };