import { Header } from "./components/layout/Header";

import Footer from "./components/layout/Footer";
import FileUploaderSection from "./components/sections/FileUploaderSection";
import FileFormSection from "./components/sections/FileFormSection";
import { CurrentFileProvider } from "./context/FileUploaderContext";



export default function App() {

  return (
    <>
      <Header></Header>
      <main className="">
        <div>
        </div>
        <div className="w-full lg:w-[1200px] h-auto lg:mx-auto">
          <CurrentFileProvider>
            <FileUploaderSection></FileUploaderSection>
            <FileFormSection ></FileFormSection>
          </CurrentFileProvider>
        </div>
      </main>
      <Footer></Footer>
    </>
  )
}