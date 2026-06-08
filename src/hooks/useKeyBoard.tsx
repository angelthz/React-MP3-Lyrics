import { useEffect } from "react";
import { logger } from "../utils/Logger";

interface UseKeyboardShortcutArgs {
    key: string
    onKeyPressed: () => void;
}

export function useKeyboard({ key, onKeyPressed }: UseKeyboardShortcutArgs) {
    useEffect(() => {
        logger.log("Mounting Keyboard")
        const keyDownHandler = (e: globalThis.KeyboardEvent) => {
            if (e.key === key) {
                e.preventDefault();
                onKeyPressed();
            }
        }

        document.addEventListener("keydown", keyDownHandler);

        return () => {
            document.removeEventListener("keydown", keyDownHandler);
        };
    }, []);
}
