interface Props {
    text?: string;
    children?: React.ReactNode;
    disabled?: boolean;
    buttonHandler?: (e: React.MouseEvent) => void;
}

export default function ControlButton({ text, children, disabled, buttonHandler }: Props) {
    return (
        <button
            tabIndex={-1}
            onClick={buttonHandler}
            className="
                w-[40px] aspect-square flex justify-center place-items-center 
                rounded-full
                hover:bg-alabaster-200 dark:hover:bg-alabaster-900 transition-colors duration-300 ease-out
                active:animate-inner-pulse
                cursor-pointer">
            {children}
            {text}
        </button>
    )
}