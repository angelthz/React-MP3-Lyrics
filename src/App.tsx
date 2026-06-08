import { Header } from "./components/layout/Header";
import Footer from "./components/layout/Footer";


// import { HashRouter, Routes, Route } from "react-router-dom"
// import HomePage from "./pages/HomePage";
// import HelpPage from "./pages/HelpPage";
// import Error404 from "./pages/Error404";
// import Home from "./pages/Home";
// import About from "./pages/About";

// export default function App() {

//   return (
//     <>
//       <HashRouter unstable_useTransitions={true} >
//         <Header></Header>
//         <main className="">
//           <div className="w-full lg:w-[1200px] h-auto lg:mx-auto">
//             <Routes>
//               <Route path="/" element={<HomePage></HomePage>} />
//               <Route path="/help" element={<HelpPage></HelpPage>} />
//               <Route path="/about" element={<About></About>} />
//               <Route path="*" element={<Error404></Error404>} />
//             </Routes>
//           </div>
//         </main>
//         <Footer></Footer>
//       </HashRouter>
//     </>
//   )
// }
import { createHashHistory, createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import Error404 from "./pages/Error404";

const hashHistory = createHashHistory();
const router = createRouter({
  routeTree,
  scrollRestoration: true,
  getScrollRestorationKey: (location) => location.pathname,
  scrollRestorationBehavior: 'instant',
  defaultNotFoundComponent: () => <Error404 />,
  history: hashHistory,
});



export default function App() {
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}