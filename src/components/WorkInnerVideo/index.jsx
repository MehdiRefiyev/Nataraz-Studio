import React from 'react'
import styles from './WorkInnerVideo.module.css'

export default function WorkInnerVideo({data}) {
  return (
    <div className={styles.videoContainer}>
        <video autoPlay loop muted>
            <source type="video/mp4" src={data} />
            Your browser does not support the video tag.
        </video>
    </div>
  )
}