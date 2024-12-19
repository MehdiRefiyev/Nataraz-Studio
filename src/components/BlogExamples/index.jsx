import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./BlogExamples.module.css";
import BlogCard from "../BlogCard";
import blogImg from "../../assets/images/png/blogImg.png";

let fakeData = [
  {
    id: 1,
    image: blogImg,
    categories: ["branding", "Art direction"],
    title: "The complete guide to cross-cultural design",
    link: "https://landing.ant.design/",
  },
  {
    id: 2,
    image: blogImg,
    categories: ["branding", "Art direction"],
    title: "The second guide to cross-cultural design",
    link: "https://landing.ant.design/",
  },
  {
    id: 3,
    image: blogImg,
    categories: ["branding", "Art direction"],
    title: "The complete guide to cross-cultural design",
    link: "https://landing.ant.design/",
  },
  {
    id: 4,
    image: blogImg,
    categories: ["branding", "Art direction"],
    title: "The mehdi new one cross-cultural design",
    link: "https://landing.ant.design/",
  }
];

export function BlogExamples() {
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
      const totalWidth = 3 * cardWidth; // Calculate total width based on card width

      // Calculate dynamic drag constraints if cards overflow
      if (totalWidth > containerWidth) {
        const dragLeft = totalWidth - containerWidth + 24 * 2;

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
        dragConstraints={
          isOverflowing ? { left: -dragConstraintLeft, right: 0 } : {}
        }
        style={{ display: "flex" }}
      >
        {fakeData.slice(-3).map((data, index) => (
          <motion.div
            key={data.id}
            className={styles.exampleCard}
            ref={index === 0 ? cardRef : null} // Assign ref only to the first card
          >
            <BlogCard data={data} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
