import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Heading from "../../components/Heading";
import WorkInnerInfo from "../../components/WorkInnerInfo";
import WorkInnerVideo from "../../components/WorkInnerVideo";

import natarazVideoFake from '../../assets/video/natarazVideo.mp4'; //bu silinecek Api gelende 
import TextArea from "../../components/TextArea";
import WorkGallery from "../../components/WorkGallery";

import fullImg from '../../assets/images/png/fullSCworkInnerPhoto.png'; //bu silinecek Api gelende 
import firstPartImg from '../../assets/images/png/partSCworkInnerPhoto.png'; //bu silinecek Api gelende 
import secondPartImg from '../../assets/images/png/partSCworkinnerSECOND.png' //bu silinecek Api gelende 
import Footer from "../../components/Footer";

import SwiperComponent from "../../components/SwiperComponent";
import Preloader from "../../components/Preloader";


let fakeObj = {
  services: ['Brand identity', 'Brand guidelines'],
  contributors: ['Avaz Jafarov', 'Avaz Jafarov']
}

let fakeArrOne = [
  {
    name: 'Brand',
    description: 'Huseynov Design crafts stylish, functional spaces, combining modern aesthetics with practicality. They deliver custom interior and exterior designs tailored to client needs.'
  },
  {
    name: `Task`,
    description: `We redefined Huseynov Design's brand, making modern design accessible and practical. With a focus on 'transformation,' we crafted a visual language that blends creativity with functionality.`
  }
];


let fakegallery = [
  {
    id: 1,
    individual: [fullImg],
    multitude:[secondPartImg, firstPartImg]
  },
  {
    id: 2,
    individual: [fullImg],
    multitude: []
  },
  {
    id: 3,
    individual: [],
    multitude: [secondPartImg, firstPartImg]
  },
  {
    id: 4,
    individual: [],
    multitude: []
  },
  {
    id: 5,
    individual: [fullImg],
    multitude: []
  }
]

let fakeImgcollection = [
  {
    id : 1,
    image: fullImg
  },
  {
    id : 2,
    image: secondPartImg
  },
  {
    id : 3,
    image: firstPartImg
  },
  {
    id : 4,
    image: secondPartImg
  },
  {
    id : 5,
    image: firstPartImg
  },
  {
    id : 6,
    image: secondPartImg
  },
  {
    id : 7,
    image: fullImg
  }
]

function WorkInner() {
  const { id } = useParams(); // Extract ID from the URL
  const [data, setData] = useState(null); // State to store fetched data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Fetch data based on the ID
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Replace with your API endpoint
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setTimeout( () => setLoading(false)  , 3000)
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <Preloader />; // Show a loading state
  if (error) return <Preloader />; // Show an error if fetching fails

  console.log(data);

  return (
    <>

      <Heading text={"Huseynov Design"} maxWidth={1200} />

      <WorkInnerInfo data={fakeObj} />

      <WorkInnerVideo data={natarazVideoFake} />

      <TextArea data={fakeArrOne} />

      <SwiperComponent data = {fakeImgcollection}/>

      <WorkGallery data={fakegallery} />

      <Footer />

    </>
  );
}

export default WorkInner;

/* <img src={data.image} alt={data.name} />
      <p>{data.description}</p>
      <p>Date: {data.date}</p>
      <div>
        Categories:
        {data.categories.map((category, index) => (
          <span key={index}> {category} </span>
        ))}
      </div> */