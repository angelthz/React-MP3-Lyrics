import { useEffect, useState } from "react";
import { getCurrentFileContext } from "../context/FileUploaderContext";

/**
 * automatic scroll to the target element
 * @param target target to scroll
 * @param offset offset top
 * @returns 
 */
export default function useScrollTo(target: HTMLElement | null, offset: number) {

    const scrollTo = () => {
        if (target) {
            let offsetTop = target.offsetTop;
            document.documentElement.scrollTo(0, offsetTop - offset);
        }
    }

    return { scrollTo };
}
