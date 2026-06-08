import { Outlet, createRootRouteWithContext, } from '@tanstack/react-router'


import { useEffect } from 'react'
import { Header } from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import { logger } from '../utils/Logger'




export const Route = createRootRouteWithContext()({
  component: RootComponent
})


function RootComponent() {


  useEffect(() => {
    console.log(`%c-> Rendering App: ${import.meta.env.MODE}`, 'background: #1a1a1a; color: #8253f8; font-weight:700;');

  })

  return (
    <>
      <Header></Header>
      <main className="w-full h-full ">
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </>

  )

}
