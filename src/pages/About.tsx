import { Link } from "@tanstack/react-router";

export default function About() {
    return (
        <article className="w-full h-[calc(100vh-6rem)] mx-auto flex justify-center items-center animate-simple-fade">
            <section className="select-none">
                <h1 className="text-9xl text-center align-middle font-bold ">About Me</h1>
                <p className="text-4xl text-center font-semibold">Under Construction</p>
                <Link to="/" className="
                    flex justify-center items-center
                    my-6 px-4 py-2
                    rounded-md
                    font-semibold text-stone-100 dark:text-stone-200
                    cursor-pointer
                    bg-main-600 hover:bg-main-500 dark:bg-main-700 hover:dark:bg-main-600
                    outline-2 outline-offset-2 outline-transparent
                    focus:outline-main-400/50 focus:dark:outline-main-600/50
                    transition-color duration-300"
                >
                    Go Home
                </Link>
            </section>
        </article>
    )
}