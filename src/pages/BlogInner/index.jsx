import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Preloader from "../../components/Preloader";
import { RelatedBlogs } from "../../components/RelatedBlogs";
import styles from './BlogInner.module.css'
import { NavLink } from 'react-router-dom'
import Footer from "../../components/Footer";


function BlogInner() {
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
        setTimeout(() => setLoading(false), 3000)
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <Preloader />; // Show a loading state
  if (error) return <Preloader />; // Show an error if fetching fails

  return (
    <>
      <div>
        <h1>{data.id}</h1>
        <div className={styles.titleContainer}>
          <h1 className={styles.articles}>Related Articles</h1>
          <h1 className={styles.articlesRes}>Related</h1>
          <NavLink to='/blog' className={styles.contentLink}>See more</NavLink>
        </div>

        <RelatedBlogs />
      </div>

      <Footer />
    </>

  );
}

export default BlogInner;

/* <img src={data.image} alt={data.name} />
      <p>{data.description}</p>
      <p>Date: {data.date}</p>
      <div>
        Categories:
        {data.categories.map((category, index) => (
          <span key={index}> {category} </span>
        ))}
      </div> */