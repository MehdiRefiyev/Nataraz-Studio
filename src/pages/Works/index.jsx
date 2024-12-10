import React, { useEffect, useRef, useState } from 'react'
import Footer from '../../components/Footer'
import { ContentTitle } from '../../components/ContentTitle'
import { motion } from "framer-motion";
import styles from './Works.module.css'

import { WorkButtons } from '../../components/WorkButtons';
import WorkFilteredContent from '../../components/WorkFilteredContent';
import AnimationWrapper from '../../ui-components/AnimationWrapper';

let fakeCategories = [
  { id: 1, categories: "Art direction" },
  { id: 2, categories: "branding" },
  { id: 3, categories: "commercial video" },
  { id: 4, categories: "digital marketing" },
  { id: 5, categories: "Platon" }
];

function Works() {
  const [categories, setCategories] = useState([]);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [dragConstraintLeft, setDragConstraintLeft] = useState(0);

  const containerRef = useRef(null);
  const sizeRef = useRef(null);

  function getCategories(e, active) {
    const btnValue = e.currentTarget.textContent;

    if (!active) {
      setCategories((categories) => {
        if (!categories.includes(btnValue)) {
          return [...categories, btnValue];
        }
        return categories;
      });
    } else {
      const filteredArray = categories.filter((item) => item.trim() !== btnValue);

      setCategories(filteredArray);
    }
  }

  // console.log(categories);

  useEffect(() => {
    if (containerRef.current && sizeRef.current) {
      const containerWidth = containerRef.current.getBoundingClientRect().width;
      const totalContentWidth = sizeRef.current.offsetWidth;

      const dragLeft = totalContentWidth - containerWidth;

      if (containerWidth < 945 && totalContentWidth > containerWidth) {
        setIsOverflowing(true);
        setDragConstraintLeft(dragLeft);
      } else {
        setIsOverflowing(false);
      }
    }
  }, [categories]); // Recalculate whenever refs change

  return (
    <>
      <AnimationWrapper>
        <div className={styles.titleConatiner}>
          <ContentTitle contentName="Works" navPath="/" navDisplay="none" linkName="See all" />
        </div>
      </AnimationWrapper>


      <AnimationWrapper>
        <div className={styles.examplesContainer} ref={containerRef}>
          <motion.div
            className={styles.cardsWrapper}
            drag={isOverflowing ? "x" : false}
            dragConstraints={isOverflowing ? { left: -dragConstraintLeft, right: 0 } : {}}
            style={{ display: "flex" }}
            ref={sizeRef}
          >
            {fakeCategories.map((data) => (
              <motion.div
                key={data.id}
                className={styles.exampleCard}
              >
                <WorkButtons name={data.categories} callback={getCategories} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimationWrapper>

      <WorkFilteredContent data={categories} />

      <Footer />
    </>
  )
}

export default Works