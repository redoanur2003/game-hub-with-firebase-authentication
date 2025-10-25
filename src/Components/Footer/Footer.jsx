import React from 'react';
import { NavLink } from 'react-router';
import pageLogo from '../../assets/GameHub-Emulator-Official-Logo.webp';


const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
                <aside>
                    <NavLink to="/"><div className="">
                        <img className="w-10 h-10" src={pageLogo} alt="PageLogo" />
                        <h1 className="text-xl font-bold">
                            GameHub</h1>
                    </div>
                    </NavLink>
                </aside>
                <NavLink to='/thanks'>
                    <nav className='grid gap-2'>
                        <h6 className="footer-title">Services</h6>
                        <a className="link link-hover">Branding</a>
                        <a className="link link-hover">Design</a>
                        <a className="link link-hover">Marketing</a>
                        <a className="link link-hover">Advertisement</a>
                    </nav>
                </NavLink>
                <NavLink to='/thanks'>
                    <nav className='grid gap-2'>
                        <h6 className="footer-title">Company</h6>
                        <a className="link link-hover">About us</a>
                        <a className="link link-hover">Contact</a>
                        <a className="link link-hover">Jobs</a>
                        <a className="link link-hover">Press kit</a>
                    </nav>
                </NavLink>
                <NavLink to='/thanks'>
                    <nav className='grid gap-2'>
                        <h6 className="footer-title">Legal</h6>
                        <a className="link link-hover">Terms of use</a>
                        <a className="link link-hover">Privacy policy</a>
                        <a className="link link-hover">Cookie policy</a>
                    </nav>
                </NavLink>
            </footer>
        </div>
    );
};

export default Footer;