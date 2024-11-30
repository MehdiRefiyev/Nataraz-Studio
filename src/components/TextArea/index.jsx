import React from 'react'
import styles from './TextArea.module.css'

export default function TextArea() {
    return (
        <div className={styles.container}>
            <div className={styles.textArea}>
                <div className={styles.partOne}>
                    <h1>
                        Working holistically, from identities to full-scale applications.
                    </h1>
                    <p>
                        We always wonder what’s next. Driven by curiosity and ambition, we explore new possibilities in creative coding, motion, sound, AI and create proprietary tech tools ourselves. Only by looking ahead, we can create the best solutions in the now.
                    </p>
                </div>
                <div className={styles.partTwo}>
                    <h1>
                        We're a team
                    </h1>
                    <p>
                        We are a diverse team of creative specialists who thrive on collaboration, working closely together and with our clients to achieve great results.
                    </p>
                </div>
            </div>
        </div>
    )
}
