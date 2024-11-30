import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./Team.module.css";
import cardImg from "../../assets/images/png/cardImg1.png";
import TeamCard from "../TeamCard";

let fakeData = [
  {
    id: 1,
    image: cardImg,
    categories: ["branding", "Art direction"],
    name: "Solar",
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 2,
    image: cardImg,
    categories: ["branding", "Art direction"],
    name: "Solar",
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 3,
    image: cardImg,
    categories: ["branding", "Art direction"],
    name: "Solar",
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 4,
    image: cardImg,
    categories: ["mehdi", "Art direction"],
    name: "Solar",
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
  {
    id: 5,
    image: cardImg,
    categories: ["mehdi", "Art direction"],
    name: "Solar",
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  }
];

export function Team() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null); // Ref for the exampleCard
  const dragCursorRef = useRef<HTMLDivElement | null>(null);

  const [isOverflowing, setIsOverflowing] = useState(false);
  const [dragConstraintLeft, setDragConstraintLeft] = useState(0);

  useEffect(() => {

    const container = containerRef.current;

    const handleMouseMove = (event: MouseEvent) => {
      const mouseX = event.pageX; // Mouse's X-coordinate relative to the document
      const mouseY = event.clientY; // Mouse's Y-coordinate relative to the document

      const dragCursor = dragCursorRef.current;

      if (container && dragCursor) {

        const containerRect = container.getBoundingClientRect();

        const containerY = containerRect.top;

        dragCursor.style.left = `${mouseX - 70}px`;
        dragCursor.style.transform = `translateY(${mouseY - (containerY + 48)}px)`;

      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    const exampleCard = cardRef.current;

    if (container && exampleCard) {
      const containerWidth = container.getBoundingClientRect().width;
      const cardWidth = exampleCard.getBoundingClientRect().width; // Dynamically calculate card width
      const totalWidth = fakeData.length * cardWidth; // Calculate total width based on card width // Also when back done working with Api you need put into place fakeData length the original api data  length

      // Calculate dynamic drag constraints if cards overflow
      if (totalWidth > containerWidth) {

        const dragLeft = totalWidth - containerWidth + (24 * (fakeData.length - 1)); // Adjust spacing dynamically// Also when back done working with Api you need put into place fakeData length the original api data  length

        setIsOverflowing(true);
        setDragConstraintLeft(dragLeft); // Set the dynamic left drag constraint
      } else {
        setIsOverflowing(false);
      }
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };

  }, []);

  return (
    <>
      <div className={styles.examplesContainer} ref={containerRef}>

        <div className={styles.dragCursor} ref={dragCursorRef} draggable>
          Drag
        </div>

        <motion.div
          className={styles.cardsWrapper}
          drag={isOverflowing ? "x" : false}
          dragConstraints={isOverflowing ? { left: -dragConstraintLeft, right: 0 } : {}}
          style={{ display: "flex" }}
        >
          {fakeData.map((data, index) => (
            <motion.div
              key={data.id}
              className={styles.exampleCard}
              ref={index === 0 ? cardRef : null} // Assign ref only to the first card
            >
              <TeamCard data={data} />
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className={styles.mobileContainer}>
        {fakeData.map((data) => (
            <TeamCard data={data} key={data.id} />
        ))}
      </div>
    </>
  );
}