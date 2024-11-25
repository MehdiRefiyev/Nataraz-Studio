import React, { useContext } from 'react';
import { DataContext } from '../../api-context/DataContext';
import styles from '../VideoContent/VideoContent.module.css';

import natarazVideoFake from '../../assets/video/natarazVideo.mp4';


export function VideoContent() {

    const { data, loading } = useContext(DataContext);

    // if(!loading && !data.videoData) return <div>...Loading</div>
    

    return (

        <div className={styles.videoContainer}>

            {
                loading === false ? (

                    data.videoData === undefined ? 

                    <video autoPlay loop muted>
                        <source type="video/mp4" src={natarazVideoFake} />
                        Your browser does not support the video tag.
                    </video>

                    :

                    <video autoPlay loop muted>
                        <source type="video/mp4" src={data.videoData[0].file} />
                        Your browser does not support the video tag.
                    </video>
                    
                )
                :
                (
                    <video autoPlay loop muted>
                        <source type="video/mp4" src={natarazVideoFake} />
                        Your browser does not support the video tag.
                    </video>
                )
            }
        </div>
    )
}
