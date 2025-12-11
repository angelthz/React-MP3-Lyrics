import { MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";


const ThemeToggle = () => {
    const [darkMode, setDarkMode] = useState<boolean | null>(null);

    const toggleDarkMode = () => setDarkMode(!darkMode);


    useEffect(() => {
        const theme = localStorage.getItem("mp3-lyrics-theme") || "light";
        if (theme && theme === "dark")
            setDarkMode(true);
        else
            setDarkMode(false);
    }, [])

    useEffect(() => {
        if (darkMode === null) return;
        document.body.classList.add("no-transitions")
        let mode = darkMode ? "dark" : "light";
        if (mode === "dark")
            document.body.classList.add("dark")
        else
            document.body.classList.remove("dark")
        window.localStorage.setItem("mp3-lyrics-theme", mode);

        setTimeout(() => {
            document.body.classList.remove("no-transitions")
        }, 300)
    }, [darkMode]);



    return (
        <div className="w-auto h-auto flex justify-center items-center">
            <button className="
                flex justify-center place-items-center
                rounded-full 
                p-2 
                cursor-pointer 
                hover:bg-woodsmoke-200/50 dark:hover:bg-woodsmoke-600/50
                transition-colors duration-300 ease-in-out
                outline-2 outline-transparent
                focus:outline-main-600/50
                overflow-hidden
                "
                onClick={toggleDarkMode}
                aria-label="Theme Button"
            >
                {darkMode ? <MoonIcon strokeWidth={1.8} className="animate-fade-left" /> : <SunIcon className="animate-fade-left" />}
            </button>
        </div>
    );
};

export default ThemeToggle;