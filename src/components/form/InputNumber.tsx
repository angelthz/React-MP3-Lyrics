import type { LucideProps } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
    id: string;
    name: string;
    label: string;
    min?: number;
    max?: number;
    required?: boolean;
    value?: string;
    placeHolder?: string;
    children?: ReactNode;
    icon: React.FC<LucideProps>;
    handleChange?: (event: React.ChangeEvent) => void;
}

const styles = {
    inputContainer: `w-[30%] inline-block input-container py-3 relative`,
    label: `w-full text-md font-semibold block mx-auto mb-2.5`,
    input: `
        block w-full mx-auto
        bg-main-light-400 dark:bg-main-dark-600
        py-1.5 pl-4 pr-8
        rounded-md
        border-2 border-light-border dark:border-dark-border
        focus:border-main-400 focus:dark:border-main-600 
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-400/50 focus:dark:outline-main-600/50
        transition-[outline] duration-300 ease-in-out
        font-semibold 
        placeholder:text-[#333333] dark:placeholder:text-[#cccccc]
        text-[#333333] dark:text-[#cccccc]
    `,
    icon: `
        absolute top-[0.55rem] end-3 stroke-[2.25] stroke-[#333333] dark:stroke-[#cccccc] opacity-50 w-[20px] h-[20px]
        
    `
};



export default function InputNumber(props: Props) {
    return (
        <div className={styles.inputContainer}>
            <label htmlFor={props.id} className={styles.label}>
                {props.label}
            </label>
            <div className="relative">
                <input
                    className={styles.input}
                    value={props.value}
                    autoComplete="false"
                    required={props.required}
                    type="number"
                    name={props.name}
                    id={props.id}
                    placeholder={props.placeHolder}
                    onChange={props.handleChange}
                    min={props.min ? props.min : 0}
                    max={props.max ? props.max : 99}
                />
                {props.icon && <props.icon className={styles.icon}></props.icon>}
            </div>
        </div>
    )
}