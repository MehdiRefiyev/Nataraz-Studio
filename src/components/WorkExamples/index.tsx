import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./WorkExamples.module.css";
import WorkCard from "../WorkCard";

import cardImg from "../../assets/images/png/cardImg1.png"

let fakeData = [
  {
    id:1,
    image: cardImg,
    categories: ["branding" , "Art direction"],
    name: "Solar",
    date: 2024,
    title:"card image carpa diyem",
    link:"https://landing.ant.design/"
  },
  {
    id:2,
    image: cardImg,
    categories: ["branding" , "Art direction"],
    name: "Solar",
    date: 2024,
    title:"card image carpa diyem",
    link:"https://landing.ant.design/"
  },
  {
    id:3,
    image: cardImg,
    categories: ["branding" , "Art direction"],
    name: "Solar",
    date: 2022,
    title:"card image carpa diyem",
    link:"https://landing.ant.design/"
  },
  {
    id:4,
    image: cardImg,
    categories: ["mehdi" , "Art direction"],
    name: "Solar",
    date: 2024,
    title:"card image carpa diyem",
    link:"https://landing.ant.design/"
  }
]



export function WorkExamples() {
  // Provide the correct type for containerRef
  const containerRef = useRef<HTMLDivElement | null>(null); 
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [dragConstraintLeft, setDragConstraintLeft] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    
    if (container) {
      const containerWidth = container.getBoundingClientRect().width; // TypeScript now recognizes this
      const totalWidth = 4 * 325; // 4 cards with 330px width each (adjust this as needed)

      // Calculate dynamic drag constraints if cards overflow
      if (totalWidth > containerWidth) {
        const dragLeft = totalWidth - containerWidth + 24 * 3;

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
        {[...Array(4)].map((_, index) => (
          <motion.div key={index} className={styles.exampleCard}>
            <WorkCard  data={fakeData[index]} /> {/* bu props kimi gonderecek Api dan gelen data ni sora hemin props ile card icinde if else islemi gedecek ve duzqun sekilde data paylanilacaq */}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
