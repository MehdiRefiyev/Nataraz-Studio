import React from 'react'
import styles from "../Services/Services.module.css";
import { ContentTitle } from '../../components/ContentTitle';
import AnimationWrapper from '../../ui-components/AnimationWrapper';
import ServicesExamples from '../../components/ServicesExamples';
import Process from '../../components/Process';
import Footer from '../../components/Footer';

function Services() {

  window.scrollTo(0,0);

  return (
    <>
      <AnimationWrapper>
        <div className={styles.primaryHeading}>
          <ContentTitle contentName="Services" navPath="" navDisplay="none" linkName="Learn more" />
        </div>
        <ServicesExamples />
        <ContentTitle contentName="Process" navPath="" navDisplay="none" linkName="Learn more" />
        <Process />
      </AnimationWrapper>

      <Footer />
    </>
  )
}

export default Services