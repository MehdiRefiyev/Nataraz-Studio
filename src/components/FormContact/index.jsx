import React, { useState } from 'react'
import styles from './FormContact.module.css'
import closeImg from '../../assets/images/png/close-18.png'

export default function FormContact() {

    const [active, setActive] = useState({
        first: false,
        second: false,
    });

    const [able, setAble] = useState({
        first: false,
        second: false,
    });


    // console.log(active.first);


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
            <form className={styles.form}>
                <div className={styles.formHead}>
                    <h1>First off all, a little about you</h1>
                    <div className={styles.mainInputs}>
                        <input type="text" placeholder='Name' />
                        <input type="text" placeholder='Company' />
                        <input type="text" placeholder='Phone' />
                        <input type="email" placeholder='Email' />
                    </div>
                </div>
                <div className={styles.formMain}>
                    <h1>Now, a little about your project</h1>

                    <div className={styles.userInteres}>
                        <h1>I am interested in:</h1>
                        <div className={styles.optionsContainer}>
                            <button type='button' className={active.first ?  styles.activBtn : ''} onClick={() => setActive({
                                    first: !active.first,
                                    second: false,

                                })}>
                                    branding
                                {active.first ? <img src={closeImg} alt='' /> : ""}
                            </button>
                            <button type='button' className={active.second ?  styles.activBtn : ''}  onClick={() => setActive({
                                    first: false,
                                    second: !active.second,

                                })}>
                                    branding
                                {active.second ? <img src={closeImg} alt='' /> : ""}
                            </button>
                        </div>
                    </div>

                    <div className={styles.userBudget}>
                        <h1>My budget is:</h1>
                        <div className={styles.optionsContainer}>
                           
                            <button type='button' className={able.first ?  styles.activBtn : ''} onClick={() => setAble({
                                    first: !able.first,
                                    second: false,
                                })}>
                                    {`1500>2000`}
                                {able.first ? <img src={closeImg} alt='' /> : ""}
                            </button>

                            <button type='button' className={able.second ?  styles.activBtn : ''} onClick={() => setAble({
                                    first: false,
                                    second: !able.second,
                                })}>
                                    branding
                                {able.second ? <img src={closeImg} alt='' /> : ""}
                            </button>
                        </div>
                    </div>

                    <input type="text" placeholder='About' className={styles.aboutUser} />
                </div>

                <div className={styles.formFotter}>
                    <button>Send Request</button>
                </div>
            </form>
        </div>
    )
}
