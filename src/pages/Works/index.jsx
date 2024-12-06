import React, { useEffect, useRef, useState } from 'react'
import Footer from '../../components/Footer'
import { ContentTitle } from '../../components/ContentTitle'
import { motion } from "framer-motion";
import styles from './Works.module.css'


import cardImg from "../../assets/images/png/cardImg1.png";
import { WorkButtons } from '../../components/WorkButtons';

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
    date: 2024,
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
    categories: ["mehdi", "Art direction"],
    name: "Solar",
    date: 2024,
    title: "card image carpa diyem",
    link: "https://landing.ant.design/",
  },
];

let fakeCategories = [
  {
    id: 1,
    categories: "mehdi",
  },
  {
    id: 2,
    categories: "ali",
  },
  {
    id: 3,
    categories: "babek",
  },
  {
    id: 4,
    categories: "asas",
  },
  {
    id: 5,
    categories: "zaz",
  },
  {
    id: 6,
    categories: "caca",
  },
  {
    id: 7,
    categories: "ssss",
  }
]

function Works() {
  const [categories, setCategories] = useState([]);

  function getCategories(e, active) {
    const newElement = e.target.textContent.trim();  // Trim any leading or trailing whitespace for accuracy
  
    if (!active) {
      // Add the newElement if it doesn't already exist in the categories array
      setCategories((categories) => {
        if (!categories.includes(newElement)) {
          return [...categories, newElement];
        }
        return categories;
      });
    } else {
      // Remove the exact match for newElement (case-sensitive and string match)
      setCategories((categories) => {
        const filteredArray = categories.filter((item) => item.trim() !== newElement); // Trim for accurate comparison
        return filteredArray;
      });
    }
  }
  

  console.log(categories);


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
      const totalWidth = fakeCategories.length * cardWidth;// Calculate total width based on card width // Also when back done working with Api you need put into place fakeData length the original api data  length


      // Calculate dynamic drag constraints if cards overflow
      if (totalWidth > containerWidth) {
        const dragLeft = totalWidth - containerWidth + (8 * (fakeData.length - 1));  // Adjust spacing dynamically// Also when back done working with Api you need put into place fakeData length the original api data  length

        setIsOverflowing(true);
        setDragConstraintLeft(dragLeft); // Set the dynamic left drag constraint
      } else {
        setIsOverflowing(false);
      }
    }
  }, []);


  return (
    <>
      <ContentTitle contentName="Works" navPath="/" navDisplay="none" linkName="See all" />

      <div className={styles.examplesContainer} ref={containerRef}>
        <motion.div
          className={styles.cardsWrapper}
          drag={isOverflowing ? "x" : false}
          dragConstraints={isOverflowing ? { left: -dragConstraintLeft, right: 0 } : {}}
          style={{ display: "flex" }}
        >
          {fakeCategories.map((data, index) => (
            <motion.div
              key={data.id}
              className={styles.exampleCard}
              ref={index === 0 ? cardRef : null} // Assign ref only to the first card
            >
              <WorkButtons name={data.categories} callback={getCategories} />
            </motion.div>
          ))}
        </motion.div>
      </div>


      <Footer />
    </>
  )
}

export default Works