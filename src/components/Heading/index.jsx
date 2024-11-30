import React from 'react'
import styles from './Heading.module.css'

export default function Heading({ text, maxWidth }) {
    return (
        <div className={styles.headingContainer}>
            <div style={{ maxWidth: `${maxWidth}px` }} className={styles.text}>
                {text}
            </div>
        </div>

    )
}
