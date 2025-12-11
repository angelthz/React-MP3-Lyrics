import { LoaderCircleIcon } from "lucide-react";

interface Props {
    text: string;
    disabled?: boolean;
    className?: string;
    isLoading?: boolean
    clickHandler?: (e: React.MouseEvent) => void;
}

export default function Button({ text, disabled, className, clickHandler, isLoading }: Props) {
    return (
        <button
            onClick={clickHandler}
            disabled={false}
            className={`
                relative
                flex justify-center items-center
                px-4 py-2
                rounded-md
                font-semibold text-stone-100 dark:text-stone-200
                cursor-pointer
                outline-2 outline-offset-2 outline-transparent
                 focus:outline-main-400/50 focus:dark:outline-main-600/50
                transition-color duration-300
                ${disabled ? "opacity-50 pointer-events-none" : ""}
                ${isLoading ? "opacity-50 pointer-events-none" : ""} 
                ${className ? className : "bg-main-600 hover:bg-main-500 dark:bg-main-700 hover:dark:bg-main-600"}
            `}
        >
            {text}
            {isLoading && <LoaderCircleIcon className="absolute animate-spin stroke-current" />}
        </button>
    )
}