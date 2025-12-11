import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement } from "react";

interface Props {
    id: string;
    label: string;
    value: string;
    required: boolean;
    fieldName: string;
    options: Option[];
    children?: ReactElement;
    handleChange: (name: string, value: string) => void;
}

interface Option {
    value: string;
    selected: boolean;
}

const styles = {
    inputContainer: `inline-block input-container relative w-[30%]`,
    label: `w-full text-md font-semibold block mx-auto mb-2.5`,
    input: `
        w-full
        py-1.5 pl-4 pr-8
        bg-main-light-400 dark:bg-main-dark-600
        rounded-md
        outline-2 outline-transparent
        border-2 border-light-border dark:border-dark-border
        focus:border-main-400 dark:focus:border-main-600
        focus:outline-2 focus:outline-offset-2 focus:outline-violet-500/35
        transition-colors duration-300 ease-in-out
        font-semibold 
        placeholder:font-semibold placeholder:opacity-50
        placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
        text-[#333333] dark:text-[#cccccc]
        
    `,
    dropDownContainer: `w-full relative mx-auto`,
    ul: `
        absolute z-10 start-0 top-1.5
        w-full max-h-[350px]
        overflow-y-scroll
        bg-main-light-400 dark:bg-main-dark-600
        rounded-md
        border-2 border-light-border dark:border-dark-border
        cursor-pointer
        font-semibold text-[#333333] dark:text-[#cccccc]
    `,
    li: `
        flex justify-between items-center
        py-1.5 pl-4 pr-4 hover:bg-main-400/50 dark:hover:bg-main-600/50
        outline-0
        focus:bg-main-400/50 focus:dark:bg-main-600/50
        transition-colors duration-300 ease-in-out
    `,
    icon: `absolute top-[0.55rem] end-3 stroke-[2.25] stroke-[#333333] dark:stroke-[#cccccc] opacity-50`,
    spanGenre: ` bg-woodsmoke-200 dark:bg-woodsmoke-700 rounded-lg px-[8px] font-bold text-[#333333] dark:text-[#cccccc]`
};


export default function InputEditableSelect(props: Props) {
    const [options, setOptions] = useState(props.options);
    const [isFocused, setIsFocused] = useState(false);

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (!(dropdownRef.current! as HTMLElement).contains(event.target as Node)) {
                setIsFocused(false)
            }
        }

        if (isFocused) {
            document.addEventListener('click', handleOutsideClick)
        } else {
            document.removeEventListener('click', handleOutsideClick)
        }

        return () => document.removeEventListener('click', handleOutsideClick)
    }, [isFocused])

    const onInputHandler = (e: React.FormEvent) => {
        let target = (e.target as HTMLInputElement);
        if (target.value === "")
            setOptions(props.options)
        else {
            let res = options.filter(op => op.value.match(new RegExp(target.value, "i")))
            setOptions(res);
        }
    };

    const onChangeHandler = (e: React.ChangeEvent) => {
        let target = (e.target as HTMLInputElement);
        props.handleChange(target.name, target.value);
    }

    const onFocusHandler = (e: React.FocusEvent) => {
        console.debug(e)
        // setDropDown(true);
        setIsFocused(true);
    };

    const onBlurHandler = (e: React.FocusEvent) => {
        setIsFocused(false);
    }

    const onSelectHandler = (e: React.MouseEvent) => {
        let target = (e.target as HTMLElement);
        props.handleChange("genre", target.textContent);
        setOptions(options.map(op => op.value === target.textContent ? { ...op, selected: true } : { ...op, selected: false }))
        setIsFocused(false);
    }


    return (
        <div className={styles.inputContainer} ref={dropdownRef}>
            <label htmlFor="track-genre" className={styles.label}>{props.label}</label>
            <div className="relative">
                <input
                    className={styles.input}
                    value={props.value}
                    autoComplete="false"
                    type="text"
                    name="genre"
                    id="track-genre"
                    placeholder="Select Genre"
                    onChange={onChangeHandler}
                    onInput={onInputHandler}
                    onFocus={onFocusHandler}
                    required={props.required}

                />
                <ChevronsUpDownIcon className={styles.icon}></ChevronsUpDownIcon>
            </div>
            {
                isFocused &&
                <div className={styles.dropDownContainer}>
                    <ul className={styles.ul} tabIndex={-1} onFocus={onFocusHandler} onBlur={onBlurHandler}>
                        {options.map(op =>
                            <li data-genre={op.value} tabIndex={-1} onClick={onSelectHandler} className={`${styles.li} ${op.selected && " pointer-events-none"}`}>
                                {op.value}{op.selected && <CheckIcon className="inline-block stroke-green-700" strokeWidth={3} />}
                            </li>)
                        }
                    </ul>
                </div>
            }
        </div>
    )
}