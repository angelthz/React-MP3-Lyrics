import { useEffect } from "react";

interface UseKeyboardShortcutArgs {
    key: string
    onKeyPressed: () => void;
}

export function useKeyboard({ key, onKeyPressed }: UseKeyboardShortcutArgs) {
    useEffect(() => {
        console.debug("Mounting Keyboard")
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
