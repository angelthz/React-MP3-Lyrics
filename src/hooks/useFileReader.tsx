import { useEffect, useRef, useState } from "react";

export interface FileResult {
    fileResult: ArrayBuffer | string | null;
    isPending: boolean;
    error: boolean;
    msg: string;
}

export enum ReadAs {
    ARRAY_BUFFER = 1,
    DATA_URL = 2,
    TEXT = 3
}

export default function useFileReader(file: File, readAs: ReadAs) {

};