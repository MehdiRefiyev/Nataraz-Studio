import React, { useState } from 'react'; // Import useState
import styles from "./ServicesCard.module.css";
import actionSign from '../../assets/images/svg/Frame.svg';
import actionClose from '../../assets/images/svg/closeFrame.svg';


export default function ServicesCard({ data }) {
    // State to manage background color change
    const [isBackgroundChanged, setIsBackgroundChanged] = useState(false);

    // Handler to toggle background color
    const handleBackgroundChange = () => {
        setIsBackgroundChanged((prev) => !prev);
    };

    return (
        <div
            className={`${styles.card} ${isBackgroundChanged ? styles.activeBackground : ""
                }`}
        >
            <div className={styles.cardMain}>
                {
                    isBackgroundChanged ? <h3>{data.name}</h3> : <h2>{data.name}</h2>
                }

                {
                    isBackgroundChanged ? 
                        <div className={styles.categories}>
                            {data.categories.map((item, index) => (
                                <div
                                    key={data.id + index}
                                    className={styles.categoriDivSecond}
                                >
                                    {item}
                                    <span>·</span>
                                </div>
                            ))}
                        </div>
                        :
                        <div className={styles.categories}>
                            {data.categories.map((item, index) => (
                                <div
                                    key={data.id + index}
                                    className={styles.categoriDiv}
                                >
                                    {item}
                                    <span>·</span>
                                </div>
                            ))}
                        </div>
                }


                {
                    isBackgroundChanged ? <h4>{data.title}</h4>  : <p>{data.title}</p>
                }
            </div>

            {/* Add onClick to change background */}
            <div
                className={styles.cardBtn}
                onClick={handleBackgroundChange}
            >
                {
                    isBackgroundChanged ? <img src={actionClose} alt="sign" /> : <img src={actionSign} alt="sign" />
                }
            </div>
        </div>
    );
}
