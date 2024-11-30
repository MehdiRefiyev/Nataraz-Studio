import React from 'react'
import styles from './TestimonialCard.module.css'

export default function TestimonialCard({ data }) {
    return (
        <div className={styles.card}>
            <div className={styles.cardImg}>
                <div draggable="false" className={styles.imagePlace}>
                    <img draggable="false" src={data.image} alt='Testimonial Card' />
                </div>
            </div>
            <div className={styles.cardMain}>
                <p>
                    “{data.title}”
                </p>
                <div className={styles.personInfo}>
                    <p>{data.position}</p>
                    <h1>{data.name}</h1>
                </div>
            </div>
        </div>
    )
}


//  {/* <div className={styles.cardCategories}>
//                     {data.categories.map((item, index) => <div key={data.id + index} className={styles.categoriDiv}>{item} <span>·</span></div>)}
//                 </div> */}
//                 {/* <div className={styles.cardInfo}>
//                     <h2>{data.name}</h2>
//                     <p>{data.date}</p>
//                 </div> */}