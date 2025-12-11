import { useState } from "react";

export default function useTextAreaGrow(min: number, max: number): [rowsNumber: number, updateRowsNum: (num: number) => void] {
    const [rows, setRows] = useState(min);

    const updateRowsNum = (num: number) => {
        if (num > max)
            setRows(max);
        else if (num > min)
            setRows(num);
        else
            setRows(min)
    };

    return [rows, updateRowsNum];
}