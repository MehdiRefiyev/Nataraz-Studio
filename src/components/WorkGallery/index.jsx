import React from 'react'
import styles from './WorkGallery.module.css'

export default function WorkGallery({ data }) {

    let multitudeImage = (item) => {
        if (item.multitude.length > 0) {
            return (
                <div className={styles.multitude}>
                    <img src={item.multitude[0]} alt="some" />
                    <img src={item.multitude[1]} alt="some" />
                </div>
            );
        }
        else {
            return <div style={{ display: 'none'}}></div>
        }
    }

    let individualImage = (item) => {
        if (item.individual.length > 0) {
            return (
                <div className={styles.individual}>
                    <img src={item.individual[0]} alt="some" />
                </div>
            );
        }
        else {
            return <div style={{ display: 'none'}}></div>
        }
    }

    let getGalery = (item) => {
        if (item.multitude.length <= 0 && item.individual.length <= 0) {
            return <div style={{ display: 'none'}}></div>
        }
        else {
            return (
                <>
                    { multitudeImage(item) }
                    { individualImage(item) }
                </>
            )
        }
    }

return (
    <div className={styles.container}>
        {
            data.map((item) => {
                return (
                    <div key={item.id} className={styles.imgholeder}>
                        {getGalery(item)}
                    </div>
                )
            })
        }
    </div>
)
}