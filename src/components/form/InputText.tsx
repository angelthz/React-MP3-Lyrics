import type { LucideProps } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
    id: string;
    name: string;
    label: string;
    required?: boolean;
    value?: string;
    placeHolder?: string;
    classname?: string;
    children?: ReactNode;
    icon?: React.FC<LucideProps>;
    handleChange?: (event: React.ChangeEvent) => void;
    handleFocus?: (e: React.FocusEvent) => void;
    handleBlur?: (e: React.FocusEvent) => void;
    handleInput?: (e: React.FormEvent) => void;
}

const styles = {
    inputContainer: `input-container py-3 relative`,
    label: `w-[90%] text-md font-semibold block mx-auto mb-2.5`,
    input: `
        block w-[90%] mx-auto
        bg-main-light-400 dark:bg-main-dark-600
        py-1.5 pl-4 pr-8
        rounded-md
        border-2 border-light-border dark:border-dark-border
        focus:border-main-400 focus:dark:border-main-600 
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-400/50 focus:dark:outline-main-600/50
        transition-[outline] duration-300 ease-in-out
        font-semibold 
        placeholder:font-semibold placeholder:opacity-50
        placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
        text-[#333333] dark:text-[#cccccc]
    `,
    icon: `
        absolute top-[0.55rem] end-12 stroke-[2.25] stroke-[#333333] dark:stroke-[#cccccc] opacity-50 w-[20px] h-[20px]
    `
};


export default function InputText(props: Props) {
    return (
        <div className={`${props.classname} ${styles.inputContainer}`}>
            <label htmlFor={props.id} className={styles.label}>
                {props.label}
            </label>
            <div className="relative">
                <input
                    required={props.required}
                    className={styles.input}
                    value={props.value}
                    autoComplete="false"
                    type="text"
                    name={props.name}
                    id={props.id}
                    placeholder={props.placeHolder}
                    onChange={props.handleChange}
                    onFocus={props.handleFocus}
                    onBlur={props.handleBlur}
                    onInput={props.handleInput}
                />
                {props.icon && <props.icon className={styles.icon}></props.icon>}
            </div>
        </div>
    )
}