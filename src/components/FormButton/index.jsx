import React, { useState } from 'react'
import closeImg from '../../assets/images/png/close-18.png'
import styles from './FormButton.module.css'

export function FormButton({ name, callback }) {

    const [active, setActive] = useState(false);

    return (
        <button type='button' className={active ? styles.activBtn : ''} onClick={(e) => {callback(e , active) ; setActive(!active)}}>
            {name}
            {active ? <img src={closeImg} alt='' /> : ""}
        </button>
    )
}
