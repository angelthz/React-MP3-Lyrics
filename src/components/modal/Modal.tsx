import { XIcon } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import Button from "../controls/Button";

interface Props {
    buttonTitle: string;
    modalTitle: string;
    clickable: boolean;
    children?: ReactNode;
    isModalOpen?: boolean;
    anim: string;
    openModal?: () => void;
    closeModal?: () => void;
}

export default function Modal(props: Props) {
    // const { isModalOpen, openModal, closeModal } = useModal();

    useEffect(() => {
        if (props.isModalOpen)
            document.body.style.overflow = "hidden";
        else
            document.body.style.overflow = "";

        return () => {
            console.debug("Unmount modal")
        }
    }, [props.isModalOpen])

    return (
        <>
            <div className="w-[90%] mx-auto pb-4">
                <Button
                    text={props.buttonTitle}
                    clickHandler={props.openModal}
                    disabled={props.clickable}
                />
            </div>
            {
                props.isModalOpen &&
                <div className={`modal-container fixed z-20 start-0 top-0 end-0 bottom-0 bg-main-dark-600/50 dark:bg-main-dark-950/80 flex justify-center place-items-center`}>
                    <div className={`
                    ${props.anim}
                        modal-dialog w-full xl:w-[70%] h-[95%] 
                        p-4
                        bg-main-light-600 dark:bg-main-dark-400 
                        border-2 border-light-border dark:border-dark-border 
                        rounded-lg 
                       `}>
                        <div className="modal-header h-[5%] relative flex justify-between place-items-center">
                            <h3 className="text-xl font-semibold">{props.modalTitle}</h3>
                            <button onClick={props.closeModal}>
                                <XIcon className="w-[36px] stroke-stone-500 dark:stroke-stone-500 hover:stroke-stone-900 dark:hover:stroke-stone-400 transition-colors duration-300 cursor-pointer" />
                            </button>
                        </div>
                        <div className="modal-body h-[95%] flex flex-col justify-between">
                            {props.children}
                        </div>
                    </div>
                </div>
            }
        </>
    );
}