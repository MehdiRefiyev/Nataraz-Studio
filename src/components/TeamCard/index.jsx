import React from 'react'
import styles from './TeamCard.module.css'
import { NavLink } from 'react-router-dom'

import img from "../../assets/images/png/LinkedIn.png"


export default function TeamCard({ data }) {
    return (
        <div className={styles.card}>
            <div className={styles.cardImg}>
                <b draggable="false">
                    <img draggable="false" src={data.image} alt={data.title} />
                </b>
            </div>
            <div className={styles.cardMain}>
                <div className={styles.cardCategories}>
                    {data.categories.map((item, index) => <div key={data.id + index} className={styles.categoriDiv}>{item} <span>·</span></div>)}
                </div>
                <div className={styles.cardInfo}>
                    <h2>{data.name}</h2>
                    <NavLink to={data.link} className={styles.linkedIn}>
                        <img src={img} alt="linkedIn" />
                    </NavLink>
                </div>
            </div>
        </div>
    )
}
