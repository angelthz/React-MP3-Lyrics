import { useEffect, useRef, useState } from "react";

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
                    console.debug("goTop Hook: ", entry)
                    setVisible(true);
                }
                else {
                    console.debug("goTop Hook: hidding", entry)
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


    return {
        goTopVisible,
        goTopRef
    }
}