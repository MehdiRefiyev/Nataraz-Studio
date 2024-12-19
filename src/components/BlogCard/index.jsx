import React from 'react'
import styles from './BlogCard.module.css'
import { Link } from 'react-router-dom';


export default function BlogCard({ data }) {
    return (
        <div className={styles.card}>
            <div className={styles.cardImg}>
                <Link to={`/blogInner/${data.id}`} draggable="false">
                    <img draggable="false" src={data.image} alt={data.title} />
                </Link>
            </div>
            <div className={styles.cardMain}>
                <div className={styles.cardCategories}>
                    {data.categories.map((item, index) => <div className={styles.categoriDiv} key={data.id + index}>{item}<span>·</span></div>)}
                </div>
                <div className={styles.cardInfo}>
                    <h2>{data.title}</h2>
                </div>
            </div>
        </div>
    )
}
