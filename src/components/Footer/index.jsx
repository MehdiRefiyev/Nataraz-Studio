import React from 'react'
import styles from "../Footer/Footer.module.css"

import footerLogo from '../../assets/images/png/footerLogo.png'

import arrow from '../../assets/images/png/arrow-foooter.png'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <div className={styles.footerContainer}>
        <div className={styles.footerMain}>
            <div className={styles.footerTitle}>
                Have a project? 
                <NavLink to="/contact" className={styles.bigTitleLink}>Let’s work</NavLink>
            </div>
            <div className={styles.footerNavs}>
                <ul>
                    <li>Sitemap</li>
                    <li>
                        <NavLink to="/works">Works</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/services">Services</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact</NavLink>
                    </li>
                </ul>
                
                <ul>
                    <li>Socials</li>
                    <li>
                        <NavLink to="/works">Works</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/services">Services</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact</NavLink>
                    </li>
                </ul>

                
                <ul className={styles.contactUl}>
                    <li>Contact</li>
                    <li>example@gmail.com</li>
                    <li>+994 00 000 00 00</li>
                </ul>
            </div>
        </div>
        <div className={styles.foooterLogo}>
            <img src={footerLogo} alt="Logo" />
        </div>
        <div className={styles.footerButtom}>
            <div className={styles.owner}>
                © Nataraz studio 2024
            </div>
            <div className={styles.upBtn} onClick={() =>  
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'smooth', // Smooth scroll
                })
            }>
                Back to top <img src={arrow} alt='arrow'/>
            </div>
            <div className={styles.standFor}>
                Website by <b>SHI Studio</b>
            </div>
        </div>
    </div>
  )
}
