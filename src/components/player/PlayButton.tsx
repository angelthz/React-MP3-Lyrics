interface Props {
    text?: string;
    children?: React.ReactNode;
    disabled?: boolean;
    buttonHandler?: (e: React.MouseEvent) => void;
}

export default function PlayerButton({ text, children, disabled, buttonHandler }: Props) {
    return (
        <button
            tabIndex={-1}
            onClick={buttonHandler}
            className="
                w-[48px] md:w-[52px] aspect-square flex justify-center place-items-center 
                rounded-full 
                bg-main-600 hover:bg-main-500
                dark:bg-main-600 dark:hover:bg-main-700 
                transition-colors duration-300 ease-in-out
                active:animate-inner-pulse
                cursor-pointer">
            {children}
            {text}
        </button>
    )
}