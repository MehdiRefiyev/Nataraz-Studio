import React, { useContext } from 'react'
import { DataContext } from '../../api-context/DataContext';
import { motion } from 'framer-motion';
import styles from '../PartnersSlider/PartnersSlider.module.css';

import logo1 from '../../assets/images/svg/Logomark-1.svg';
import logo2 from '../../assets/images/svg/Logomark-2.svg';
import logo3 from '../../assets/images/svg/Logomark-3.svg';

const fakeData = [
    { title: "Check" , logo : logo1 , link: 'https://landing.ant.design/'},
    { title: "Network" , logo : logo2 , link : 'https://landing.ant.design/'},
    { title: "Refresh" , logo : logo3 ,  link: 'https://landing.ant.design/'},
    { title: "Page" , logo : logo2 ,  link: 'https://landing.ant.design/'},
];

export function PartnersSlider() {

    const { data:{partnersData}, loading } = useContext(DataContext);

    // let partners = data.partnersData;

    const duplicatedArray = partnersData ? [...partnersData, ...partnersData ] : [];

 

    const dupFake = [...fakeData, ...fakeData ];

    // if(loading) return <div>..LOading</div>

    return (
        <div className={styles.sliderContainer}>

            <h2 className={styles.sliderTitle}>Trusted by enterprises all over the world</h2>

            <motion.div
                animate={{
                    x: ['-100%', '0%'],
                    transition: {
                        ease: 'linear',
                        duration: 25,
                        repeat: Infinity,
                    },
                }}
                className={styles.slideTrack}
            >
                {
                     loading ===  true ? ( //helelik bura true qalsin api duzeltenden sora false gebul elemelidi

                     partnersData === undefined ?

                        dupFake.map((slide, index) => (
                            <a href={slide.link} key={index} className={styles.slide} style={{ width: `${100 / fakeData.length}%` }}>
                                <div className={styles.slideContent}>
                                    <div className={styles.slideLogoArea}>
                                        <img src={slide.logo} alt='partner logo' />
                                    </div>
                                    <h1 className={styles.partnerName}> 
                                        {slide.title}
                                    </h1>
                                </div>
                            </a>

                        ))
                                               
                        :

                        duplicatedArray.map((slide, index) => (
                            <a href={slide.link} key={index} className={styles.slide} style={{ width: `${100 / partnersData.length}%` }}>
                                <div className={styles.slideContent} >
                                    <div className={styles.slideLogoArea}>
                                        <img src={slide.logo} alt='partner logo'/>
                                    </div>
                                    <h1 className={styles.partnerName}> 
                                        {slide.title}
                                    </h1>
                                </div>
                            </a>

                        ))
                    ) 
                    : 
                    (
                        dupFake.map((slide, index) => (

                            <a href={slide.link} key={index} className={styles.slide} style={{ width: `${100 / fakeData.length}%` }}>
                                <div className={styles.slideContent}>
                                    <div className={styles.slideLogoArea}>
                                        <img src={slide.logo} alt="partner icon" />
                                    </div>
                                    <h1 className={styles.partnerName}> 
                                        {slide.title}
                                    </h1>
                                </div>
                            </a>
                        ))
                    )
                }
            </motion.div>
        </div>
    );
}
