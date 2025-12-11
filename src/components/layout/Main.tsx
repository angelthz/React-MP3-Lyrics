import type { ReactElement } from "react";

export interface Props {
    msg: string
    children: ReactElement | ReactElement[]
}

export default function Main({ msg, children }: Props) {
    return (
        <main className="w-[100%] h-[calc(100vh-6rem)]">
            {children}
        </main>
    )
}