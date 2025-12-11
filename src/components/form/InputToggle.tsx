interface Props {
    name: string;
    id: string;
    text: string;
    changeHandler?: (e: React.ChangeEvent) => void;
}

const styles = {
    labelOutter: `
        p-1 w-fit flex justify-between items-center gap-2 text-md font-semibold
    `,
    inputInner: `
        appearance-none peer
    `,
    toggleInner: `
        w-12 h-7 flex items-center shrink-0 p-0.5 
        bg-main-light-400 dark:bg-main-dark-600
        border-2 border-light-border  dark:border-dark-border
        rounded-full
        after:w-5 after:h-5 
        after:bg-[#cccccc] dark:after:bg-[#333333]
        after:rounded-full
        peer-checked:after:bg-main-light-50
        peer-checked:bg-main-600
        transition-colors duration-300 ease-in-out
        after:duration-300
        peer-checked:after:translate-x-full
        outline-2 outline-transparent outline-offset-2
        
        peer-focus:outline-main-400/50 dark:peer-focus:outline-main-600/50
        cursor-pointer
    `
};

export default function InputToggle(props: Props) {
    return (
        <label htmlFor={props.id} className={styles.labelOutter}>
            {props.text}
            <input onChange={props.changeHandler} type="checkbox" className={styles.inputInner} id={props.id} name={props.name} />
            <span className={styles.toggleInner}></span>
        </label>
    )
}