import React from 'react';
import NavBar from '../Header/NavBar/NavBar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Root = () => {
    return (
        <div>
            <NavBar></NavBar>
            <div className='bg-linear-to-r from-[#3b5b68] to-[#414345]'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;