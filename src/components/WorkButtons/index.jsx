import React, { useState } from 'react'
import closeImg from '../../assets/images/png/close-blue.png'
import styles from './WorkButtons.module.css'

export function WorkButtons({ name, callback}) {

    const [active, setActive] = useState(false);

    return (
        <button type='button' className={active ? styles.activBtn : styles.disActivBtn} onClick={(e) => {callback(e , active) ; setActive(!active)}}>
            {name}
            {active ? <img src={closeImg} alt='button' /> : ""}
        </button>
    )
}
