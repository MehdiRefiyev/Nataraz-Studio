import React from 'react'
import styles from './WorkCard.module.css'
import { Link } from 'react-router-dom';


export default function WorkCard({ data }) {

    return (
        <div className={styles.card}>
            <div className={styles.cardImg}>
                <Link to={`/workInner/${data.id}`} draggable="false">
                    <img draggable="false" src={data.image} alt={data.title} />
                </Link>
            </div>
            <div className={styles.cardMain}>
                <div className={styles.cardCategories}>
                    {data.categories.map((item, index) => <div key={data.id + index} className={styles.categoriDiv}>{item} <span>·</span></div>)}
                </div>
                <div className={styles.cardInfo}>
                    <h2>{data.name}</h2>
                    <p>{data.date}</p>
                </div>
            </div>
        </div>
    )
}
