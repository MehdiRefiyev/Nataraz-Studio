import React from 'react'
import preloaderImg from '../../assets/images/svg/preloader.svg'
import styles from './Preloader.module.css'

export default function Preloader() {
  return (
    <div className={styles.preloaderContainer}>
        <img className={styles.preloaderImg} src={preloaderImg} alt='preloader'/>
    </div>
  )
}
