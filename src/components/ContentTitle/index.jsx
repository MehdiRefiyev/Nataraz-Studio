import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from "../ContentTitle/ContentTitle.module.css"

export  function ContentTitle({contentName ,  navPath , navDisplay , linkName}) {
  return (
    <div className={styles.contentContainer}>
        <h1 className={styles.contentName}>{contentName}</h1>

        <div className={styles.contentDiv}>
            <p className={styles.contentTitle}>
                From fast-growing brands to Fortune 50’s.
            </p>

            <NavLink to={navPath} className={styles.contentLink} style={{display : navDisplay}}>
                {linkName}
            </NavLink>
        </div>

    </div>
  )
}
