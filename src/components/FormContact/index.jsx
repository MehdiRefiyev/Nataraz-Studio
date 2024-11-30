import React from 'react'
import styles from './FormContact.module.css'

export default function FormContact() {
    return (
        <div className={styles.container}>
            <div className={styles.navigationArea}>
                <div className={styles.navBar}>
                    <ul className={styles.socialBar}>
                        <li>
                            Socials
                        </li>
                        <li>
                            <a href="/#">Instagram</a>
                        </li>
                        <li>
                            <a href="/#">Facebook</a>
                        </li>
                        <li>
                            <a href="/#">Twitter</a>
                        </li>
                        <li>
                            <a href="/#">Tiktok</a>
                        </li>
                        <li>
                            <a href="/#">Behance</a>
                        </li>
                    </ul>

                    <ul className={styles.contactBar}>
                        <li>
                            Contact
                        </li>
                        <li>
                            example@gmail.com
                        </li>
                        <li>
                            +994 00 000 00 00
                        </li>
                        <li>
                            <a href="/#">Whatsapp</a>
                        </li>
                        <li>
                            <a href="/#">Telegram</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={styles.form}>
                <div>
                    <h1>First off all, a little about you</h1>
                    <div>
                        <input type="text" placeholder='Name' />
                        <input type="text" placeholder='Company' />
                        <input type="text" placeholder='Phone' />
                        <input type="email" placeholder='Email' />
                    </div>
                </div>
                <div>
                    <h1>Now, a little about your project</h1>

                    <div>
                        <h1>I am interested in:</h1>
                        <button>branding</button>
                    </div>

                    <div>
                        <h1>My budget is:</h1>
                        <button>{`${1500} > ${2000}`}</button>
                    </div>

                    <input type="text"  placeholder='About'/>
                </div>

                <div>
                    <button>Send Request</button>
                </div>
            </div>
        </div>
    )
}
