import FileFormSection from "../components/sections/FileFormSection";
import FileUploaderSection from "../components/sections/FileUploaderSection";
import { CurrentFileProvider } from "../context/FileUploaderContext";

export default function HomePage() {
    return (
        <CurrentFileProvider>
            <section className="animate-simple-fade">
                <FileUploaderSection></FileUploaderSection>
                <FileFormSection ></FileFormSection>
            </section>
        </CurrentFileProvider>
    )
}