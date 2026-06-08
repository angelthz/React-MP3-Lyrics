
export default function FigureCaption({ src, alt, caption }: { src: string, alt: string, caption: string }) {
    return (
        <figure className="bg-light-border dark:bg-dark-border mx-0 p-2 my-4 table rounded-sm">
            <img className="max-w-full h-auto outline-0 mx-auto rounded-sm" alt={alt} src={src} loading="lazy" />
            <figcaption className="bg-light-border dark:bg-dark-border py-[3px] px-[5px] table-caption caption-bottom text-center">
                {caption}
            </figcaption>
        </figure>
    )
}