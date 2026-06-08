export default function Blockquote({ children }: { children: React.ReactElement }) {
    return (
        <blockquote className="pt-[6px] pl-[6px] pb-[6px] pr-[12px] border-l-2 border-main-600 bg-light-border/50 dark:bg-dark-border/50">
            <p>
                <strong>Note:</strong>
                {children}
            </p>
        </blockquote>
    )
}