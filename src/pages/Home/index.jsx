import React from 'react';
import styles from "../Home/Home.module.css";
import { VideoContent } from '../../components/VideoContent';
import { PartnersSlider } from '../../components/PartnersSlider';
import { ContentTitle } from '../../components/ContentTitle';
import { WorkExamples } from '../../components/WorkExamples/index.tsx';     
import AnimationWrapper from '../../ui-components/AnimationWrapper/index.tsx';
import { BlogExamples } from '../../components/BlogExamples/index.tsx';
import ServicesExamples from '../../components/ServicesExamples/index.jsx';
import Footer from '../../components/Footer/index.jsx';

function Home() {
  return (
    <>
      <AnimationWrapper>
        <div className={styles.studioBased}>
          <h1>We are a creative studio</h1>
          <span>based in Baku</span>
          <p>
            We can help you with art direction, branding, digital marketing
            services, and commercial advertisement videos.
          </p>
        </div>
      </AnimationWrapper>

      <VideoContent />

      <AnimationWrapper>
        <PartnersSlider />
        <ContentTitle contentName="Work" navPath="/works" navDisplay="flex" linkName="See all" />
        <WorkExamples />
        <ContentTitle contentName="Services" navPath="/services" navDisplay="flex" linkName="Learn more" />
        <ServicesExamples />
        <ContentTitle contentName="Blog" navPath="/blog" navDisplay="flex" linkName="See more" />
        <BlogExamples />
      </AnimationWrapper>

      <Footer />
    </>
  );
}

export default Home;
