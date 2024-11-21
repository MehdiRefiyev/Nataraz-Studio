import React from 'react'
import styles from "./ServicesExamples.module.css"
import ServicesCard from '../ServicesCard'

let fakeData = [
    {
        id: 1,
        name: 'Branding',
        categories: ["branding", "Art direction"],
        title: "In the digital world, it's essential to deliver your brand identity to your target audience accurately. We are your companions on this journey.",
    },
    {
        id: 2,
        name: 'Art Direction',
        categories: ["branding", "Art direction"],
        title: "In the digital world, it's essential to deliver your brand identity to your target audience accurately. We are your companions on this journey.",
    },
    {
        id: 3,
        name: 'Digital Marketing',
        categories: ["branding", "Art direction" , "mehddiiiiasdasnd"],
        title: "In the digital world, it's essential to deliver your brand identity to your target audience accurately. We are your companions on this journey.",
    },
    {
        id: 4,
        name: 'Branding',
        categories: ["mehdi", "Art direction"],
        title: "Bomba shakalaka world, it's essential to deliver your brand identity to your target audience accurately. We are your companions on this journey.",
    }
]

export default function ServicesExamples() {
    return (
        <div className={styles.container}>

            {fakeData.map((item) => <ServicesCard key={item.id} data={item} />)}

        </div>
    )
}
