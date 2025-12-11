import { type LucideProps } from "lucide-react";

export type ToolTipPosition = { TOP: "top", LEFT: "left", BOTTOM: "bottom", RIGHT: "right" };

interface Props {
    text: string;
    icon: React.FC<LucideProps>
    position?: ToolTipPosition;
}
//left-[calc(100%+12px)] -bottom-[98px]
/* 

before:top-[15%] before:-left-2
        before:border-t-[9px] before:border-t-transparent
        before:border-b-[9px] before:border-b-transparent
        before:border-r-[9px] before:border-main-dark-950
*/
const styles = {
    container: `
        block w-fit relative px-2.5
    `,
    icon: `
        peer w-[20px] h-[20px] stroke-[2.25] stroke-[#333333] dark:stroke-[#cccccc] opacity-50
    `,
    tip: `
        absolute z-20
        bottom-full left-1/2 
        -translate-x-1/2 
        w-[120px] md:w-[150px]
        p-2 mb-3
        rounded-md 
        bg-main-dark-800
        text-sm text-dark-text font-semibold
        
        before:absolute before:-bottom-1.5 before:left-1/2 before:-z-10 before:h-3 before:w-3 before:-translate-x-1/2 
        before:rotate-45  before:bg-main-dark-800

        shadow-lg shadow-main-dark-900/50 dark:shadow-main-dark-950-90
        
        opacity-0
        pointer-events-none
        peer-hover:opacity-100
        transition-opacity duration-300 
        
    `
};

export default function ToolTips(props: Props) {
    return (
        <div className={styles.container}>
            <props.icon className={styles.icon}></props.icon>
            <span className={styles.tip}>{props.text}</span>
        </div>
    )
}