import React, { useContext } from 'react';
import { DataContext } from '../../api-context/DataContext';
import styles from '../VideoContent/VideoContent.module.css';

import natarazVideoFake from '../../assets/video/natarazVideo.mp4';


export function VideoContent() {

    const { data, loading } = useContext(DataContext);

    console.log(data);


    let renderUi = () =>{

        if(loading === false){

            if(data.videoData === undefined) {
                return  <video autoPlay loop muted>
                            <source type="video/mp4" src={natarazVideoFake} />
                            Your browser does not support the video tag.
                        </video>
            }
            else{
                console.log(data.videoData); //
                
                return  <video autoPlay loop muted>
                            <source type="video/mp4" src={data.videoData[0]} />  
                            {/* bura bir daha Api gelende bax   */}
                            Your browser does not support the video tag.
                        </video>
            }

        }
        else{
            return  <video autoPlay loop muted>
                        <source type="video/mp4" src={natarazVideoFake} />
                        Your browser does not support the video tag.
                    </video>
        }
    }

    // if(!loading && !data.videoData) return <div>...Loading</div>
    
    return (

        <div className={styles.videoContainer}>
            {renderUi()}
        </div>
    )
}
