
// import ScrollToAnchor from "../hooks/useScrollToAnchor";
import FigureCaption from "./FigureCaption";
import useGoTop from "../hooks/useGoTop";
import { ArrowUpIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";



const styles = {
    link: `
         dark:hover:text-main-400 
         hover:text-main-500
        font-semibold
        transition-colors duration-300 ease-in-out
        decoration-2 underline-offset-2
        hover:underline
    `,
    goTopButton: `
        fixed z-10 bottom-10 right-6
        flex justify-center items-center
        w-12 aspect-square
        bg-main-600 hover:bg-main-500
        dark:bg-main-700 dark:hover:bg-main-600
        transition-colors duration-300
        outline-2 outline-offset-2 outline-transparent
        focus:outline-main-400/50 dark:focus:outline-main-600/50
        rounded-full 
        cursor-pointer
    `,
    goTopVisible: `
        translate-y-0 transition-transform duration-300
        `,
    goTopHidden: `
        translate-y-[250px] transition-transform duration-500
    `

};

export default function HelpPage() {
    //custom hooks
    // ScrollToAnchor();
    const { goTopRef, goTopVisible } = useGoTop<HTMLElement>();
    return (
        <>
            <article className="
                w-full md:max-w-[840px] 
                mx-auto my-12
                bg-main-light-600 dark:bg-main-dark-400 border-2 
                border-light-border dark:border-dark-border 
                rounded-lg 
                text-[18px] font-medium text-justify leading-[1.6]
                animate-simple-fade
                ">
                <section id="intro" className="pt-4">
                    <h1 className="px-8 text-5xl font-bold" id="start">Help</h1>
                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                    <p className="px-8 py-2"><strong>Mp3 Lyrics</strong> is an application designed to manage the lyrics of your favorite songs. With it, you can obtain lyrics (either synchronized or plain text) by searching by name, artist, and album, and integrate them directly into your MP3 file.</p>
                    <p className="px-8 py-2">Although the app usually finds the correct lyrics automatically, it includes specialized tools for cases where there are no results or the synchronization is inaccurate. You can manually add synchronization or correct existing timing. Additionally, Mp3 Lyrics includes a complete metadata (Tag) editor so that your audio players display the information correctly.</p>
                </section>
                <section className="px-8" id="table-of-contents" ref={goTopRef} >
                    <h2 className="text-3xl font-bold my-4">Table of Contents</h2>
                    <ol className="pl-8 my-4 list-decimal">
                        <li><Link className={styles.link} to="#upload-your-files">Upload Your File</Link></li>
                        <li className="">
                            <Link className={styles.link} to="#tag-editor">Tag Editor (Metadata)</Link>
                            <ol className="pl-4">
                                <li><Link className={styles.link} to="#basic-fields">2.1 Basic Fields</Link></li>
                                <li><Link className={styles.link} to="#advanced-fields">2.2 Advanced Fields</Link></li>
                                <li><Link className={styles.link} to="#cover-art">2.3 Cover Art</Link></li>
                            </ol>
                        </li>
                        <li><Link className={styles.link} to="#lyric-search">Lyric Search</Link></li>
                        <li className="">
                            <Link className={styles.link} to="#sync-tool">Synchronization Tool</Link>
                            <ol className="pl-4">
                                <li><Link className={styles.link} to="#keyboard-controls">4.1 Keyboard Controls</Link></li>
                                <li><Link className={styles.link} to="#row-controls">4.2 Row Controls</Link></li>
                                <li><Link className={styles.link} to="#row-editor">4.3 Modal Controls</Link></li>
                                <li><Link className={styles.link} to="#modal-controls">4.4 Modal Controls</Link></li>
                                <li><Link className={styles.link} to="#test-mode">4.5 Test Mode</Link></li>
                            </ol>
                        </li>
                        <li><Link className={styles.link} to="#save-and-download">Save and Download</Link></li>
                    </ol>
                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                </section>

                <section className="px-8 my-4">
                    <h2 className="text-3xl font-bold my-4" id="upload-your-files">1. Upload Your File</h2>
                    <FigureCaption src="im-1.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">To start, click on the <strong>"Upload file"</strong> box or drag your song directly into it.</p>
                    <blockquote className="mb-4 py-4 pt-[1px] pl-[12px] pb-[1px] pr-[12px] border-l-2 border-main-600 bg-light-border/50 dark:bg-dark-border/50">
                        <p className="my-2"><strong>Note:</strong> The application only supports audio files in <strong>.mp3</strong> format.</p>
                    </blockquote>
                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                </section>

                <section className="px-8 my-4">
                    <h2 id="tag-editor" className="text-3xl font-bold my-4">2. Tag Editor (Metadata)</h2>
                    <p className="my-2">Once the file is uploaded, you can view and edit its metadata. Any changes you make in the form will be automatically applied when downloading the final file.</p>
                    <h3 id="basic-fields" className="text-2xl font-bold">2.1 Basic Fields</h3>
                    <FigureCaption src="im-3.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <p className="my-2">If the file already contains information, the form will fill automatically; otherwise, it will appear empty. Basic fields are essential for lyric searching:</p>
                    <ul>
                        <li>Song Title</li>
                        <li>Artist Name</li>
                        <li>Album Name</li>
                    </ul>
                    <h3 id="advanced-fields" className="text-2xl font-bold">2.2 Advanced Fields</h3>
                    <FigureCaption src="im-4.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">You can edit more detailed information by enabling the <strong>"Advanced Editor"</strong> option. This will display additional fields such as:</p>
                    <ul className="list-disc pl-8">
                        <li>Release Year</li>
                        <li>Track Number</li>
                        <li>Genre, among others.</li>
                    </ul>
                    <h3 id="cover-art" className="text-2xl font-bold">2.3 Cover Art</h3>
                    <FigureCaption src="im-5.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <p className="my-2">Clicking on the <strong>"Image+"</strong> logo (or the current cover art) allows you to select a new cover image for your file.</p>
                    <ul>
                        <li><strong>Supported formats:</strong> JPG, JPEG, PNG, BMP.</li>
                        <li><strong>Max size:</strong> 800kb.</li>
                    </ul>
                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                </section>

                <section className="px-8 my-4">
                    <h2 id="lyric-search" className="text-3xl font-bold my-4">3. Lyric Search</h2>
                    <FigureCaption src="im-6.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <p className="my-2">To get the best results, ensure the <em>Title</em>, <em>Artist</em>, and <em>Album</em> fields are spelled correctly.
                        The lyrics box may appear full or empty depending on whether the original file already contained data. In any case, you can use the search engine to find new lyrics.</p>
                    <FigureCaption src="im-7.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <p className="my-2">When searching, you may get the following results:</p>
                    <ul className="list-disc pl-8">
                        <li><strong>Synced Lyrics:</strong> Text that includes timestamps (karaoke style).</li>
                        <li><strong>Plain Lyrics:</strong> Song text without timing synchronization.</li>
                        <li><strong>No Results:</strong> No lyrics were found in the database.</li>
                    </ul>

                    <blockquote className="my-4 py-4 pt-[6px] pl-[6px] pb-[6px] pr-[12px] border-l-2 border-main-600 bg-light-border/50 dark:bg-dark-border/50">
                        <p className="my-2"><strong>Tip:</strong> In any of these cases, you can always use the synchronization tool to correct timing or create the synchronization from scratch.</p>
                    </blockquote>

                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                </section>

                <section id="sync-tool" className="px-8 my-4">
                    <h2 className="text-3xl font-bold my-4">4. Synchronization Tool</h2>
                    <FigureCaption src="im-8.png" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">To start, the text box must contain the song lyrics. If the search yields no results, you can write them manually or copy/paste them from an external source (like Google). Then, press the button to launch the tool.</p>
                    <FigureCaption src="im-24.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">The process is simple: play the audio and assign timestamps to each line exactly when it plays in the song. You can do this using <strong>keyboard shortcuts</strong> or <strong>on-screen buttons</strong>.</p>

                    <h3 id="keyboard-controls" className="text-2xl font-bold">4.1 Keyboard Shortcuts</h3>
                    <p className="my-2">To activate shortcuts, start the audio playback. The lyrics box will light up, indicating that editing mode is active.</p>
                    <FigureCaption src="im-9.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <blockquote className="my-4 py-4 pt-[6px] pl-[6px] pb-[6px] pr-[12px] border-l-2 border-main-600 bg-light-border/50 dark:bg-dark-border/50">
                        <p className="my-2"><strong>Note:</strong> Shortcuts only work while audio is playing.</p>
                    </blockquote>

                    <h4 className="text-xl font-bold">Enter Key</h4>
                    <p className="my-2">
                        <strong><code>Enter</code> Key (Add Timestamp):</strong> Assigns the current time to the first line and automatically jumps to the next one.
                    </p>
                    <FigureCaption src="im-10.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Space Key</h4>
                    <p className="my-2"><strong><code>Space</code> Key (Add Pause):</strong> Inserts a blank line below the last synchronized row (useful for instrumental breaks or silence).</p>
                    <FigureCaption src="im-12.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Delete Key</h4>
                    <p className="my-2"><strong><code>Delete</code> Key (Remove Timestamp):</strong> Removes the timestamp from the last synchronized line.</p>
                    <FigureCaption src="im-11.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>


                    <h3 id="row-controls" className="text-2xl font-bold">4.2 Row Controls</h3>
                    <p className="my-2">If you prefer using the mouse, each row has quick control buttons:</p>

                    <h4 className="text-xl font-bold">Add a Timestamp</h4>
                    <p className="my-2"><strong><code>Clock +</code> Icon:</strong> Adds a timestamp.</p>
                    <FigureCaption src="im-13.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Delete Timestamp</h4>
                    <p className="my-2"><strong><code>Clock -</code> Icon:</strong> Removes the existing timestamp.</p>
                    <FigureCaption src="im-14.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h3 id="row-editor" className="text-2xl font-bold">4.3 Row Editor</h3>
                    <p className="my-2">Click the <strong>"Pencil"</strong> icon on any row to display precision options.</p>
                    <FigureCaption src="im-15.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Adjust Time</h4>
                    <p className="my-2"><strong>Adjust Time:</strong> Use the <code>+</code> or <code>-</code> buttons to move the timestamp forward or backward with millisecond precision.</p>
                    <FigureCaption src="im-16.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Edit Lyric</h4>
                    <p className="my-2"><strong>Edit Text:</strong> Click on the text box to fix typos or change lyrics.</p>
                    <FigureCaption src="im-17.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Add New Rows</h4>
                    <p className="my-2"><strong>Add/Delete Rows:</strong>Use the arrow icons (<code>Up</code>/<code>Down</code>) to insert new lines.</p>
                    <FigureCaption src="im-18.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h4 className="text-xl font-bold">Delete Rows</h4>
                    <p className="my-2">Use the <strong>"Trash"</strong> icon to delete the current row.</p>
                    <FigureCaption src="im-19.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <blockquote className="my-4 py-4 pt-[6px] pl-[6px] pb-[6px] pr-[12px] border-l-2 border-main-600 bg-light-border/50 dark:bg-dark-border/50">
                        <p className="my-2"><strong>Important!</strong> To confirm any changes to the selected row, press the <strong>"save"</strong> icon.</p>
                    </blockquote>

                    <p className="my-2">If you close the menu or select another row without saving, <strong>changes will be discarded</strong>.</p>
                    <FigureCaption src="im-20.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <p className="my-2">Don't forget to save any changes you make.</p>
                    <FigureCaption src="im-21.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <h3 id="modal-controls" className="text-2xl font-bold">Modal Controls</h3>
                    {/* <p className="my-2">Modal Buttons</p> */}
                    <br />
                    <h4 className="text-xl font-bold">Close Sync Tool</h4>
                    <FigureCaption src="im-27.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">Click on the <strong>"Close"</strong> button (up to right ) to close the Sync Tool dialog, <strong>any changes you've made will be discarded.</strong></p>

                    <h4 className="text-xl font-bold">Reset</h4>
                    <FigureCaption src="im-26.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">If you clock the <strong>"Reset"</strong> button all <i>timestamps</i> will be reset to 0:00.0.</p>

                    <h4 className="text-xl font-bold">Save Lyrics</h4>
                    <FigureCaption src="im-28.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>
                    <p className="my-2">Press the <strong>Save & Close:</strong> if you want to save any changes you've made to the lyrics and returns to the main form. You will see the updated lyrics in the text box.</p>


                    <h3 id="test-mode" className="text-2xl font-bold">Test your Lyrics</h3>
                    <p className="my-2">Click on the "Test" button to test your lyrics.</p>
                    <FigureCaption src="im-29.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                    <hr className="my-4 bg-light-border dark:bg-dark-border h-[2px] border-0" />
                </section >

                <section className="px-8 my-4">
                    <h2 className="text-3xl font-bold my-4" id="save-and-download">5. Save and Download</h2>
                    <p className="my-2">Once editing is finished you need to:</p>

                    <p className="my-2">Press on the <strong>Save Changes & Download:</strong> button processes the final file and downloads the MP3 to your device with all updated information (Tags, Cover Art, and Synced Lyrics).</p>
                    <FigureCaption src="im-30.gif" alt="Imagen uno" caption="File Uploader."></FigureCaption>

                </section>

            </article >

            <Link
                to="#start"
                aria-label="Go To Top of Page"
                className={`${goTopVisible ? styles.goTopHidden : styles.goTopVisible} ${styles.goTopButton}`}>
                <ArrowUpIcon width={24} className="stroke-[2.5] stroke-white"></ArrowUpIcon>
            </Link>
        </>
    )
}