import React, { useState } from 'react';
import './Header.css';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/svg/Logo.svg';
import ToggleNav from '../../ui-components/ToggleNav';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleNavbar = () => {
        setIsOpen(!isOpen);
        document.body.style.overflow = isOpen ? 'visible' : 'hidden';
    };

    const closeNavbar = () => {
        setIsOpen(false);
    }

    return (
        <div className='header'>
            <div className='nav-logo' onClick={closeNavbar}>
                <NavLink to="/" className='logo-a'>
                    <img src={logo} alt="Company logo" />
                </NavLink>
            </div>

            <nav className='def-nav'>
                <ul>
                    <li>
                        <NavLink to="/works">Works</NavLink>
                    </li>
                    <li>
                        <NavLink to="/services">Services</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact</NavLink>
                    </li>
                </ul>
            </nav>

            <NavLink to="/contact" className="btnNav">
                I have a project
            </NavLink>

            <div
                id='resNav-Menu'
                className={isOpen ? 'menu-btn-close' : 'menu-btn-open'}
                onClick={toggleNavbar}
            >
                Menu
            </div>

            {isOpen && <ToggleNav toggle={toggleNavbar} />}
        </div>
    );
}
