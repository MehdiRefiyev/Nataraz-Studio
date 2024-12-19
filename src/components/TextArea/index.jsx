import React from 'react'
import styles from './TextArea.module.css'

export default function TextArea({ data }) {

    return (
        <div className={styles.container}>
            <div className={styles.textArea}>
                <div className={styles.partOne}>
                    <h1>
                        {data[0].name}
                    </h1>
                    <p>
                        {data[0].description}
                    </p>
                </div>
                <div className={styles.partTwo}>
                    <h1>
                        {data[1].name}
                    </h1>
                    <p>
                        {data[1].description}
                    </p>
                </div>
            </div>
        </div>
    )
}
