import React from 'react'
import "../Home/Home.css"
import { VideoContent } from '../../components/VideoContent';
import { PartnersSlider } from '../../components/PartnersSlider';
import { ContentTitle } from '../../components/ContentTitle';

function Home() {
  // const authHeader = 'Basic ' + btoa('shinataraz:12345shi');

  // fetch('/api/v1/partners/', {
  //   method: 'GET',
  //   headers: { 'Authorization': authHeader },
  //   mode: 'cors'
  // })
  // .then(response => {
  //   // Log the response status
  //   console.log('Status:', response.status);

  //   // Check if the response is ok (status is 200-299)
  //   if (!response.ok) {
  //     throw new Error(`HTTP error! Status: ${response.status}`);
  //   }

  //   // Parse and return the response JSON
  //   return response.json();
  // })
  // .then(data => {
  //   // Log the full data object
  //   console.log('Data:', data[3].logo);
  // })
  // .catch(error => {
  //   // Log any errors
  //   console.error('Fetch error:', error);
  // });

  return (
    <>
      <div className='studio-based'>
        <h1>
          We are a creative studio
        </h1>
        <span>
          based in Baku
        </span>
        <p>We can help you with art direction, branding, digital marketing services and commercial advertisement videos.</p>
      </div>

      <VideoContent />

      <PartnersSlider />

      <ContentTitle contentName={"Work"} navPath = {'/works'} navDisplay= {'flex'} linkName = {"See all"} />
      <ContentTitle contentName={"Services"} navPath = {'/services'} navDisplay= {'flex'} linkName = {"Learn more"} />
      <ContentTitle contentName={"Blog"} navPath = {'/blog'} navDisplay= {'flex'} linkName = {"See more"} />


    </>
  )
}

export default Home