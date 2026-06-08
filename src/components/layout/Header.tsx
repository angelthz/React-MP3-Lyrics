
import { Link } from "@tanstack/react-router";
import ThemeToggle from "../ThemeToggle";

interface Props {

}

const styles = {
    anchor: `
        px-1
        rounded-lg
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-600/50
        text-lg
        hover:text-main-600 hover:dark:text-main-400
        transition-color duration-300
    `,
    active: `
        px-1
        rounded-lg
        outline-2 outline-offset-2 outline-main-600/50
        text-lg
        hover:text-main-600 hover:dark:text-main-400
        transition-color duration-300
    `
};

export function Header(props: Props) {
    return (
        <header className="
            w-full h-16
            border-b border-light-border dark:border-dark-border
            bg-main-light-600 dark:bg-main-dark-400
            px-4">
            <nav className="w-full lg:w-[1224px] h-full mx-auto flex justify-between items-center">
                <div className="w-[50%] flex justify-start gap-2 text-3xl font-bold">
                    <a href="/" className="flex gap-4">
                        <i>
                            <svg width="36" height="36" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 280.692C4 275.851 5.92308 271.209 9.34619 267.786C12.7693 264.362 17.412 262.439 22.253 262.439H168.277C173.118 262.439 177.761 264.362 181.184 267.786C184.607 271.209 186.53 275.851 186.53 280.692C186.53 285.533 184.607 290.176 181.184 293.599C177.761 297.022 173.118 298.945 168.277 298.945H22.253C17.412 298.945 12.7693 297.022 9.34619 293.599C5.92308 290.176 4 285.533 4 280.692ZM22.253 201.596H265.627C270.468 201.596 275.11 199.673 278.533 196.25C281.956 192.827 283.88 188.184 283.88 183.343C283.88 178.502 281.956 173.859 278.533 170.436C275.11 167.013 270.468 165.09 265.627 165.09H22.253C17.412 165.09 12.7693 167.013 9.34619 170.436C5.92308 173.859 4 178.502 4 183.343C4 188.184 5.92308 192.827 9.34619 196.25C12.7693 199.673 17.412 201.596 22.253 201.596ZM22.253 104.247H265.627C270.468 104.247 275.11 102.324 278.533 98.9004C281.956 95.4773 283.88 90.8346 283.88 85.9936C283.88 81.1526 281.956 76.5099 278.533 73.0868C275.11 69.6636 270.468 67.7406 265.627 67.7406H22.253C17.412 67.7406 12.7693 69.6636 9.34619 73.0868C5.92308 76.5099 4 81.1526 4 85.9936C4 90.8346 5.92308 95.4773 9.34619 98.9004C12.7693 102.324 17.412 104.247 22.253 104.247Z" className="fill-main-400 dark:fill-main-500" />
                                <path d="M492.353 164.555L399.482 195.512V426.716C399.482 467.043 355.918 499.729 302.132 499.729C248.347 499.729 204.783 467.043 204.783 426.716C204.783 386.389 248.347 353.704 302.132 353.704C325.277 353.704 346.256 360.032 362.976 370.132V69.8092C362.969 64.6951 364.574 59.7089 367.562 55.5586C370.551 51.4083 374.77 48.3048 379.623 46.6888L476.972 14.2471C480.631 13.0285 484.527 12.6968 488.339 13.2792C492.151 13.8617 495.77 15.3417 498.898 17.5973C502.025 19.8529 504.573 22.8194 506.329 26.2525C508.085 29.6856 509.001 33.4869 509 37.3432V141.458C509.001 146.568 507.394 151.549 504.406 155.695C501.418 159.84 497.201 162.94 492.353 164.555Z" className="fill-main-500 dark:fill-main-600" />
                            </svg>

                        </i>
                        <span>MP3 Lyrics</span>
                    </a>
                </div>
                <div className="w-[55%] flex justify-between items-center">
                    <ul className="w-[75%] md:w-[90%] flex justify-end gap-4 font-semibold">
                        <li>
                            <Link inactiveProps={{ className: styles.anchor }} to="/" activeProps={{ className: styles.active }} >Home</Link>
                        </li>
                        <li>
                            <Link inactiveProps={{ className: styles.anchor }} to="/help" activeProps={{ className: styles.active }} >Help</Link>
                        </li>
                        <li>
                            <Link inactiveProps={{ className: styles.anchor }} to="/about" activeProps={{ className: styles.active }}>About</Link>
                        </li>
                        <li>
                            <a href="https://github.com/angelthz" target="_blank" className={styles.anchor}>Github</a>
                        </li>
                        {/* <li>
                            <a href="/help"
                                className={styles.anchor}
                            >Help</a>
                        </li> */}

                    </ul>
                    <ThemeToggle ></ThemeToggle>
                </div>
            </nav>

        </header>
    )
}