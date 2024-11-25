import React, { useState } from 'react';
import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/svg/Logo.svg';
import ToggleNav from '../../ui-components/ToggleNav';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleNavbar = () => {
        const appContainer = document.body.querySelector('.appContainer');

        if (appContainer instanceof HTMLElement) {
            appContainer.style.height = isOpen ? 'fit-content' : '100vh';
            appContainer.style.overflow = isOpen ? 'visible' : 'hidden';
        }

        setIsOpen(!isOpen);
    };

    const closeNavbar = () => {

        if (isOpen) {

            const appContainer = document.body.querySelector('.appContainer');

            if (appContainer instanceof HTMLElement) {
                appContainer.style.height = isOpen ? 'fit-content' : '100vh';
                appContainer.style.overflow = isOpen ? 'visible' : 'hidden';
            }

            setIsOpen(false);
        }
    }

    return (
        <div className={styles.header}>
            <div className={styles.navLogo}>
                <NavLink to="/" className={styles.logoA}>
                    <img src={logo} alt="Company logo" />
                </NavLink>
            </div>

            <div className={styles.navLogoSecond} onClick={closeNavbar}>
                <NavLink to="/" className={styles.logoA}>
                    <img src={logo} alt="Company logo" />
                </NavLink>
            </div>

            <nav className={styles.defNav}>
                <ul>
                    <li>
                        <NavLink to="/works">Works <span></span></NavLink>
                    </li>
                    <li>
                        <NavLink to="/services">Services <span></span></NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About <span></span></NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact <span></span></NavLink>
                    </li>
                </ul>
            </nav>

            <NavLink to="/contact" className={styles.btnNav}>
                I have a project
            </NavLink>

            <div
                id={styles.resNavMenu}
                className={isOpen ? styles.menuBtnClose : styles.menuBtnOpen}
                onClick={toggleNavbar}
            >
                Menu
            </div>

            {isOpen && <ToggleNav toggle={toggleNavbar} />}
        </div>
    );
}
