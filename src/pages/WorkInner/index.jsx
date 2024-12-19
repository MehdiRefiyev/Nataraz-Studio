import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Heading from "../../components/Heading";
import WorkInnerInfo from "../../components/WorkInnerInfo";
import WorkInnerVideo from "../../components/WorkInnerVideo";

import natarazVideoFake from '../../assets/video/natarazVideo.mp4'; //bu silinecek Api gelende 
import TextArea from "../../components/TextArea";

let fakeObj = {
  services: ['Brand identity' , 'Brand guidelines'],
  contributors : ['Avaz Jafarov' , 'Avaz Jafarov']
}

let fakeArrOne = [
  {
    name : 'Brand',
    description: 'Huseynov Design crafts stylish, functional spaces, combining modern aesthetics with practicality. They deliver custom interior and exterior designs tailored to client needs.'
  },
  {
    name : `Task`,
    description: `We redefined Huseynov Design's brand, making modern design accessible and practical. With a focus on 'transformation,' we crafted a visual language that blends creativity with functionality.` 
  }
];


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
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p>Loading...</p>; // Show a loading state
  if (error) return <p>Error: {error}</p>; // Show an error if fetching fails

  return (
    <>
      {/* <h1>{data.id}</h1> */}

      <Heading text={"Huseynov Design"} maxWidth={1200} />

      <WorkInnerInfo data = {fakeObj}/>

      <WorkInnerVideo data = {natarazVideoFake} />

      <TextArea data={fakeArrOne}/>

      {/* <TextArea />  bunu her yer ucun modifiye eleki gelen api text dataya gore deyissin bax ozude
      haralarda istifade olunur ve check ele ki sonda duz isleyir yoxsa yox hem gorunus olaraq butun device-lerde ve funksianiliqinda yoxla
      ve bezi case-lerede mesel text dehset cox olsa ve sayre meselere */}

      

    </>
  );
}

export default WorkInner;

//<Footer />

/* <img src={data.image} alt={data.name} />
      <p>{data.description}</p>
      <p>Date: {data.date}</p>
      <div>
        Categories:
        {data.categories.map((category, index) => (
          <span key={index}> {category} </span>
        ))}
      </div> */