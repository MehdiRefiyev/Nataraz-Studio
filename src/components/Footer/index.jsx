import React from 'react'
import "../Footer/Footer.css"

import footerLogo from '../../assets/images/png/footerLogo.png'

import arrow from '../../assets/images/png/arrow-foooter.png'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <div className='footer-container'>
        <div className='footer-main'>
            <div className='footer-title'>
                Have a project? 
                <span>
                    Let’s work
                </span>
            </div>
            <div className='footer-navs'>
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

                
                <ul className='contact-ul'>
                    <li>Contact</li>
                    <li>example@gmail.com</li>
                    <li>+994 00 000 00 00</li>
                </ul>
            </div>
        </div>
        <div className='foooter-logo'>
            <img src={footerLogo} alt="Logo" />
        </div>
        <div className='footer-buttom'>
            <div className='owner'>
                © Nataraz studio 2024
            </div>
            <div className='up-btn' onClick={() =>  window.scrollTo(0,0)}>
                Back to top <img src={arrow}/>
            </div>
            <div className='stand-for'>
                Website by <b>SHI Studio</b>
            </div>
        </div>
    </div>
  )
}
