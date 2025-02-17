import React from 'react'
import Heading from '../../components/Heading'
import FormContact from '../../components/FormContact'
import AnimationWrapper from '../../ui-components/AnimationWrapper'
import styles from './Contact.module.css'

function Contact() {
  return (
    <>
      <AnimationWrapper>
        <div className={styles.titleContainer}>
          <Heading text={"Contact"} maxWidth={550} />
        </div>
        <FormContact />
      </AnimationWrapper>
    </>
  )
}

export default Contact