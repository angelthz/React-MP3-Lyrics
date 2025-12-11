import * as React from "react"

const ClockPlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        className="lucide lucide-clock-plus-icon lucide-clock-plus"
        {...props}
    >
        <path d="M12 6v6l3.644 1.822M16 19h6" />
        <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
    </svg>
)



const ClockMinusOld = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        className="lucide lucide-clock-plus-icon lucide-clock-plus"
        {...props}
    >
        <path d="M12 6v6l3.644 1.822" />
        <path d="M16 19h6" />
        <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
    </svg>
)

const ClockMinusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-clock-plus-icon lucide-clock-plus"
        {...props}
    >
        <path d="M12 6v6l3.644 1.822" />
        <path d="M16 19h6" />
        <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
    </svg>
);


const ClockMinusTabler = (props: React.SVGProps<SVGSVGElement>) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
            <title>clock-minus</title>
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                <path d="M20.477 15.022a9 9 0 1 0-7.998 5.965" />
                <path d="M12 7v5l3 3m1 4h6" />
            </g>
        </svg>
    )
}


export { ClockPlusIcon, ClockMinusIcon, ClockMinusTabler };
