import { useEffect, useRef, useState } from "react";
import { logger } from "../utils/Logger";

export default function useGoTop<T>() {
    const [goTopVisible, setVisible] = useState(true);
    const goTopRef = useRef<T | null>(null);

    useEffect(() => {
        const options = {
            rootMargin: "0px",
            scrollMargin: "0px",
            threshold: 0.25,
        };
        const callback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry: IntersectionObserverEntry) => {
                if (entry.isIntersecting) {
                    logger.log("goTop Hook: ", entry)
                    setVisible(true);
                }
                else {
                    logger.log("goTop Hook: hidding", entry)
                    setVisible(false);
                }

            });
        };

        const observer = new IntersectionObserver(callback, options);

        if (goTopRef)
            observer.observe((goTopRef.current as Element));

        return () => {
            observer.disconnect();
        };
    }, []);

    const goTopHandler = () => {
        (goTopRef.current as Element).scrollIntoView();
    };

    return {
        goTopVisible,
        goTopRef
    }
}