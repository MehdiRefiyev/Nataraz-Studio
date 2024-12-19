import React from 'react'
import Heading from '../../components/Heading'
import TextArea from '../../components/TextArea'
import { ContentTitle } from '../../components/ContentTitle'
import { PartnersSlider } from '../../components/PartnersSlider'
import AnimationWrapper from '../../ui-components/AnimationWrapper'
import { Team } from '../../components/Team'
import styles from './About.module.css'
import { Testimonials } from '../../components/Testimonials'
import Footer from '../../components/Footer/index.jsx'

let fakeArrOne = [
  {
    name : 'Working holistically, from identities to full-scale applications.',
    description: 'We always wonder what’s next. Driven by curiosity and ambition, we explore new possibilities in creative coding, motion, sound, AI and create proprietary tech tools ourselves. Only by looking ahead, we can create the best solutions in the now.'
  },
  {
    name : `We're a team`,
    description: 'We are a diverse team of creative specialists who thrive on collaboration, working closely together and with our clients to achieve great results.' 
  }
];

let fakeArrSecond = [
  {
    name : 'Our Vision',
    description: 'Our vision is to operate under the “Made in Azerbaijan” brand, entering the global market, collaborating with both local and international companies, and helping local creatives access global opportunities.'
  },
  {
    name : `Our Mission`,
    description: 'The brand’s mission is to work with premium companies in Azerbaijan and assist entrepreneurs in building their brands while keeping partners informed about global trends in marketing and design.' 
  }
]

function About() {
  return (
    <div className={styles.container}>
      <AnimationWrapper>

        <Heading text="Curious and driven" maxWidth={660} />

        <TextArea data = {fakeArrOne}/>

        <ContentTitle contentName="Team" navPath="" navDisplay="none" linkName="Learn more" />

      </AnimationWrapper>

      <Team />

      <AnimationWrapper>

        <PartnersSlider />

        <TextArea data={fakeArrSecond} />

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