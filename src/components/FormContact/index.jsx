import React, { useState, useRef, useEffect } from 'react'
import styles from './FormContact.module.css'
import { FormButton } from '../FormButton';

export default function FormContact() {

    const textRef = useRef(null);
    const nameRef = useRef('');
    const companyRef = useRef('');
    const phoneRef = useRef('');
    const emailRef = useRef('');

    const [currentValue, setCurrentValue] = useState("");

    const [categories, setCategories] = useState([]);

    function getCategories(e, active) {

        let newElement = e.target.textContent;

        if (!active) {
            
            if (!categories.includes(newElement)) {
                
                setCategories(categories => [...categories, newElement])
            }
        }
        else {
            
            const index = categories.indexOf(newElement); // Find the index of the string

            if (index !== -1) {
                const filteredArray = categories.filter(item => item !== newElement);
                
                setCategories(filteredArray)
            }
        }
    }

    useEffect(() => {
        if (textRef.current) {

            let element = textRef.current;

            
            if (element.value === '') {
                
                element.style.height = "53px";
            }
            else {
                
                element.style.height = "px";
                
                const scrollHeight = element.scrollHeight;
                
                element.style.height = `${scrollHeight}px`;
            }
        }
    }, [currentValue]);


    const handleSubmit = (event) => {

        event.preventDefault();

        let newObj = {
            
            name: nameRef.current.value,
            
            company: companyRef.current.value,
            
            phone: phoneRef.current.value,
            
            email: emailRef.current.value,
            
            about: textRef.current.value,

            categories: categories,
        }

        
        nameRef.current.value = '';
        
        companyRef.current.value = '';
        
        phoneRef.current.value = '';
        
        emailRef.current.value = '';
        
        textRef.current.value = '';


        console.log(newObj);

    }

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
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formHead}>
                    <h1>First off all, a little about you</h1>
                    <div className={styles.mainInputs}>
                        <input type="text" placeholder='Name' required
                            
                            ref={nameRef} />
                        <input type="text" placeholder='Company' required
                            
                            ref={companyRef} />
                        <input type="tel" placeholder='Phone' required
                            
                            ref={phoneRef} />
                        <input type="email" placeholder='Email'
                            
                            ref={emailRef} />
                    </div>
                </div>
                <div className={styles.formMain}>
                    <h1>Now, a little about your project</h1>

                    <div className={styles.userInteres}>
                        <h1>I am interested in:</h1>
                        <div className={styles.optionsContainer}>

                            <FormButton name={"branding"} callback={getCategories} />
                            <FormButton name={"Mehdi"} callback={getCategories} />
                            <FormButton name={"Rail"} callback={getCategories} />

                        </div>
                    </div>

                    <div className={styles.userBudget}>
                        <h1>My budget is:</h1>
                        <div className={styles.optionsContainer}>
                            <FormButton name={"1500>2000"} callback={getCategories} />
                            <FormButton name={"1750>2000"} callback={getCategories} />
                            <FormButton name={"1 manat"} callback={getCategories} />

                        </div>
                    </div>
                    <textarea placeholder="About" ref={textRef} onChange={e => { setCurrentValue(e.target.value); }} className={styles.aboutUser} />
                </div>

                <div className={styles.formFotter}>
                    <button>Send Request</button>
                </div>
            </form>
        </div>
    )
}
