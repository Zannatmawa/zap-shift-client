import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../pages/shared/Footer/Footer'
import Navbar from '../pages/shared/Navbar/Navbar'

const HomeLayouts = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Navbar />
            <Outlet></Outlet>
            <Footer />
        </div>
    )
}

export default HomeLayouts