import React from 'react'
import Heading from '../../components/Heading'
import FormContact from '../../components/FormContact'

function Contact() {
  return (
    <>
      <Heading text={"Contact"}  maxWidth={550}/>

      <FormContact />

    </>
  )
}

export default Contact