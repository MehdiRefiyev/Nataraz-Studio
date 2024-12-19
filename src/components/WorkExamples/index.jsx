import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./WorkExamples.module.css";
import WorkCard from "../WorkCard";

import cardImg from "../../assets/images/png/cardImg1.png";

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
    categories: ["branding", "Art direction"],
    name: "Solar",
    date: 2023,
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 3,
    image: cardImg,
    categories: ["branding", "Art direction"],
    name: "Solar",
    date: 2022,
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 4,
    image: cardImg,
    categories: ["mehdi", "Art direction"],
    name: "Solar",
    date: 2024,
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 5,
    image: cardImg,
    categories: ["branding", "Art direction"],
    name: "Solar",
    date: 2025,
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  }
];

export function WorkExamples() {
  const containerRef = useRef(null);
  const cardRef = useRef(null); // Ref for the exampleCard
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [dragConstraintLeft, setDragConstraintLeft] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const exampleCard = cardRef.current;

    if (container && exampleCard) {
      const containerWidth = container.getBoundingClientRect().width;
      const cardWidth = exampleCard.getBoundingClientRect().width; // Dynamically calculate card width
      const totalWidth = 4 * cardWidth; // Calculate total width based on card width

      // Calculate dynamic drag constraints if cards overflow
      if (totalWidth > containerWidth) {
        const dragLeft = totalWidth - containerWidth + 24 * 3; // Adjust spacing dynamically

        setIsOverflowing(true);
        setDragConstraintLeft(dragLeft); // Set the dynamic left drag constraint
      } else {
        setIsOverflowing(false);
      }
    }
  }, []);

  return (
    <div className={styles.examplesContainer} ref={containerRef}>
      <motion.div
        className={styles.cardsWrapper}
        drag={isOverflowing ? "x" : false}
        dragConstraints={isOverflowing ? { left: -dragConstraintLeft, right: 0 } : {}}
        style={{ display: "flex" }}
      >
        {fakeData.slice(-4).map((data, index) => (
          <motion.div
            key={data.id}
            className={styles.exampleCard}
            ref={index === 0 ? cardRef : null} // Assign ref only to the first card
          >
            <WorkCard data={data} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
