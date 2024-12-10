import React from 'react'
import Heading from '../../components/Heading'
import FormContact from '../../components/FormContact'
import AnimationWrapper from '../../ui-components/AnimationWrapper'

function Contact() {
  return (
    <>
      <AnimationWrapper>
        <Heading text={"Contact"} maxWidth={550} />

        <FormContact />
      </AnimationWrapper>
    </>
  )
}

export default Contact