import React from 'react'
import styles from './WorkInnerInfo.module.css'

export default function WorkInnerInfo({data}) {

  return (
    <div className={styles.container}>
        <div className={styles.services}>
            <h1>Services</h1>
            <div className={styles.categories}>
                {data.services.map((item , index) => <div className={styles.categoriDiv} key={index}>{item}<span>·</span></div>)}
            </div>
        </div>
        <div className={styles.contributors}>
            <h1>Contributors</h1>
            <div className={styles.categories}>
                {data.contributors.map((item , index) => <div className={styles.categoriDiv} key={index}>{item}<span>,</span></div>)}
            </div>
        </div>
    </div>
  )
}
