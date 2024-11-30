import React from 'react'
import Heading from '../../components/Heading'
import TextArea from '../../components/TextArea'
import { ContentTitle } from '../../components/ContentTitle'
import { PartnersSlider } from '../../components/PartnersSlider'
import AnimationWrapper from '../../ui-components/AnimationWrapper/index.tsx'
import { Team } from '../../components/Team/index.tsx'
import styles from './About.module.css'
import { Testimonials } from '../../components/Testimonials/index.tsx'
import Footer from '../../components/Footer/index.jsx'

function About() {
  return (
    <div className={styles.container}>
      <AnimationWrapper>

        <Heading text="Curious and driven" maxWidth={660} />

        <TextArea />

        <ContentTitle contentName="Team" navPath="" navDisplay="none" linkName="Learn more" />

      </AnimationWrapper>

      <Team />

      <AnimationWrapper>

        <PartnersSlider />

        <TextArea />

        <ContentTitle contentName="Testimonials" navPath="" navDisplay="none" linkName="Learn more" />

      </AnimationWrapper>

      <Testimonials />

      <Footer />

    </div >
  )
}

export default About


// <Heading text="Curious and driven" maxWidth={660} />
// {/* bu componentde mobile ucun max-witdh var uje sen sadce desctopdaki max witdh gonder basqa yerlerde istifade elesen bu komponenti */}

// <TextArea />
// {/* buna api dan text ucun data gelmelidi ona esasende icindeki text deyisecek gelecek ucun yadda saxla */}

// <ContentTitle contentName="Team" navPath="" navDisplay="none" linkName="Learn more" />

// <TextArea />
// {/* buna api dan text ucun data gelmelidi ona esasende icindeki text deyisecek gelecek ucun yadda saxla */}