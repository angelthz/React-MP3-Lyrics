import type { ReactNode } from "react";

interface Props {
    id: string;
    name: string;
    desc: string;
    value?: string;
    placeHolder?: string;
    children?: ReactNode;
    handleChange?: (event: React.ChangeEvent) => void;
}

export default function InputSelect({ name, id, desc, value, placeHolder, children, handleChange }: Props) {
    return (
        <div className="pb-4 relative">
            <label
                htmlFor={id}
                className="
                    w-[90%]
                    text-md font-semibold
                    block mx-auto
                    mb-2.5
                "
            >
                {desc}
            </label>
            <div className="relative">
                <input
                    className="
                    block w-[90%] mx-auto
                    bg-light-500 dark:bg-dark-900
                    py-1.5 pl-4 pr-8
                    rounded-md
                    outline-0
                    border-2 border-light-border dark:border-dark-border
                    focus:border-main-900 dark:focus:border-main-300
                    transition-[border] duration-300 ease-in-out
                    placeholder:font-semibold placeholder:opacity-50
                    placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
                    font-semibold 
                    text-[#333333] dark:text-[#cccccc]
                    focus:outline-2 focus:outline-offset-2 focus:outline-violet-500/35
                "
                    value={value}
                    autoComplete="false"
                    type="se"
                    name={name}
                    id={id}
                    placeholder={placeHolder}
                    onChange={handleChange} />

                {children}
            </div>
        </div>
    )
}