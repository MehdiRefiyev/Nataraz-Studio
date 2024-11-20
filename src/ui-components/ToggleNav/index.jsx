import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './ToggleNav.module.css';


export default function ToggleNav({toggle}) {    
    return (
        <div className={styles.resNav}>
            <ul>
                <li>
                    <NavLink to="/works" onClick = {toggle}>Works</NavLink>
                </li>
                <li>
                    <NavLink to="/services" onClick = {toggle}>Services</NavLink>
                </li>
                <li>
                    <NavLink to="/about" onClick = {toggle}>About</NavLink>
                </li>
                <li>
                    <NavLink to="/contact" onClick = {toggle}>Contact</NavLink>
                </li>
            </ul>
        </div>
    )
}

