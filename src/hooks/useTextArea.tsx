import React, { useState } from "react";
import { logger } from "../utils/Logger";


interface TextAreaState {
    text: string;
    rows: number;
}

interface UseTextArea {
    value: TextAreaState,
    updateAutoGrow: (grow: boolean) => void,
    updateTextArea: (value: string) => void,
    handleChange: (e: React.ChangeEvent) => void
}

export default function useTextArea(initValue: string, grow: boolean, min = 5, max = 25): UseTextArea {
    const [autoGrow, setAutoGrow] = useState(grow);
    const [value, setValue] = useState({
        text: initValue,
        rows: min,
    });

    logger.log("val: ", value, initValue)

    const updateAutoGrow = (grow: boolean) => setAutoGrow(grow);

    const getRowsNumber = (text: string): number => {
        return text.split("\n").length;
    };

    const updateContent = (text: string) => {
        if (autoGrow) {
            let rowsNum = getRowsNumber(text);
            if (rowsNum > max)
                setValue({ text, rows: max });
            else if (rowsNum > min)
                setValue({ text, rows: rowsNum });
            else
                setValue({ text, rows: min });
        }
        else
            setValue({ text, rows: min });
    };

    const updateTextArea = (text: string) => {
        updateContent(text);
    }

    const handleChange = (e: React.ChangeEvent) => {
        let target = e.target as HTMLTextAreaElement;
        updateContent(target.value);
    };

    return {
        value,
        updateAutoGrow,
        updateTextArea,
        handleChange
    };
}