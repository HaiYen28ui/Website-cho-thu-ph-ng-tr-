import React from "react"
import Header from './Header'
import { Outlet, useLocation } from 'react-router-dom'
import {Navigation, Search} from './index'
import { Contact, Footer} from "../../components"
import { useSelector } from "react-redux"
import { path } from "../../ultils/constant"

const Home = () => {
    const {isLoggedIn} = useSelector(state => state.auth)
    const location = useLocation()
    
    return (
        <div className="w-full flex gap-4 flex-col items-center h-full">
            <Header/>
            <Navigation/>
            {location.pathname !== `/${path.CONTACT}` && !location.pathname?.includes(path.DETAIL) && <Search />}
            <div className=" w-[85%] lg:w-[75%] flex flex-col items-start justify-start mt-3">
                <Outlet/>
            </div>
            <Contact/>
            <Footer/>
        </div>
    )
}
export default Home