import { LoaderCircleIcon } from "lucide-react";

interface Props {
    name: string;
    isLoading: boolean;
    classname?: string;
}

export default function InputSubmit({ name, isLoading, classname }: Props) {
    return (
        <div className="input-container py-3 relative">
            <div className="block w-[90%] mx-auto mb-2.5">
                {/* <input
                    className={`${isLoading ? "opacity-50 pointer-events-none" : ""} 
                        relative
                        flex justify-center items-center
                        px-4 py-1.5
                        bg-main-600 hover:bg-main-500 dark:bg-main-700 hover:dark:bg-main-600
                        rounded-sm
                        font-semibold text-stone-100 dark:text-stone-200
                        cursor-pointer
                        outline-2 outline-offset-2 outline-transparent
                        focus:outline-main-400/50 focus:dark:outline-main-600/50
                        transition-color duration-300
                    `}
                    type="submit"
                    value={name} />
                {isLoading && <LoaderCircleIcon className="absolute animate-spin stroke-current" />} */}

                <button
                    disabled={false}
                    className={`
                        relative
                        flex justify-center items-center
                        px-4 py-1.5
                        rounded-sm
                        font-semibold text-stone-100 dark:text-stone-200
                        cursor-pointer
                        outline-2 outline-offset-2 outline-transparent
                         focus:outline-main-400/50 focus:dark:outline-main-600/50
                        transition-color duration-300
                        ${isLoading ? "opacity-50 pointer-events-none" : ""} 
                        ${classname ? classname : "bg-main-600 hover:bg-main-500 dark:bg-main-700 hover:dark:bg-main-600"}
                    `}
                >
                    {name}
                    {isLoading && <LoaderCircleIcon className="absolute animate-spin stroke-current" />}
                </button>
            </div>
        </div>
    )
}