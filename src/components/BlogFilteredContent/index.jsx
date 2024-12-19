import React from 'react'
import blogImg from "../../assets/images/png/blogImg.png";
import styles from './BlogFilteredContent.module.css';
import BlogCard from '../BlogCard';

let fakeData = [
    {
        id: 1,
        image: blogImg,
        categories: ["branding", "Art direction"],
        name: "Solar",
        date: 2024,
        title: "The complete guide to cross-cultural design",
        link: "https://landing.ant.design/",
    },
    {
        id: 2,
        image: blogImg,
        categories: ["Art direction"],
        name: "Solar",
        date: 2024,
        title: "The complete guide to cross-cultural design",
        link: "https://landing.ant.design/",
    },
    {
        id: 3,
        image: blogImg,
        categories: ["commercial video", "branding", "Platon"],
        name: "Solar",
        date: 2022,
        title: "The complete guide to cross-cultural design",
        link: "https://landing.ant.design/",
    },
    {
        id: 4,
        image: blogImg,
        categories: ["Platon", "digital marketing"],
        name: "Solar",
        date: 2024,
        title: "The complete guide to cross-cultural design",
        link: "https://landing.ant.design/",
    },
    {
        id: 5,
        image: blogImg,
        categories: ["Platon"],
        name: "Solar",
        date: 2024,
        title: "The complete guide to cross-cultural design",
        link: "https://landing.ant.design/",
    },
];

export default function BlogFilteredContent({ data }) {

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
                    <BlogCard data={card} />
                </div>
            ))
        }</div>
    )
}