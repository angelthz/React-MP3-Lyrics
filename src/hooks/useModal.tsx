import { useState } from "react";

export default function useModal(): {
    isModalOpen: boolean,
    anim: string;
    openModal: () => void,
    closeModal: () => void
} {
    const [isModalOpen, setIsOpen] = useState(false);
    const [anim, setAnim] = useState("");

    const openModal = () => {
        setAnim("animate-fade-in");
        setIsOpen(true);
    }
    const closeModal = () => {
        setTimeout(() => {
            setIsOpen(false);
        }, 300);
        setAnim("animate-fade-out");
    }

    return {
        isModalOpen,
        anim,
        openModal,
        closeModal
    };
}