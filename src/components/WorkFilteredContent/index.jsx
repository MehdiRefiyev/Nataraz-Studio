import React from 'react'
import cardImg from "../../assets/images/png/cardImg1.png";
import styles from './WorkFilteredContent.module.css';
import WorkCard from '../WorkCard';

let fakeData = [
    {
        id: 1,
        image: cardImg,
        categories: ["branding", "Art direction"],
        name: "Solar",
        date: 2024,
        title: "card image carpa diyem",
        link: "https://landing.ant.design/",
    },
    {
        id: 2,
        image: cardImg,
        categories: ["Art direction"],
        name: "Solar",
        date: 2024,
        title: "card image carpa diyem",
        link: "https://landing.ant.design/",
    },
    {
        id: 3,
        image: cardImg,
        categories: ["commercial video", "branding", "Platon"],
        name: "Solar",
        date: 2022,
        title: "card image carpa diyem",
        link: "https://landing.ant.design/",
    },
    {
        id: 4,
        image: cardImg,
        categories: ["Platon", "digital marketing"],
        name: "Solar",
        date: 2024,
        title: "card image carpa diyem",
        link: "https://landing.ant.design/",
    },
    {
        id: 5,
        image: cardImg,
        categories: ["Platon"],
        name: "Solar",
        date: 2024,
        title: "card image carpa diyem",
        link: "https://landing.ant.design/",
    },
];

export default function WorkFilteredContent({ data }) {

    // Filter cards based on matching categories from `data` prop
    const cards =
        data.length === 0
            ? fakeData // If `data` is empty, use all `fakeData`
            : fakeData.filter((obj) =>
                obj.categories.some((category) => data.includes(category))
            );

    return (
        <div className={styles.container}>{
            cards.map((card) => (
                <div key={card.id} className={styles.cardContainer}>
                    <WorkCard data={card} />
                </div>
            ))
        }</div>
    )
}