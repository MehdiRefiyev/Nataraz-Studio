import React from 'react'
import { NavLink } from 'react-router-dom'
import "../ContentTitle/ContentTitle.css"

export  function ContentTitle({contentName ,  navPath , navDisplay , linkName}) {
  return (
    <div className='content-container'>
        <h1 className='content-name'>{contentName}</h1>

        <div className='content-div'>
            <p className='content-title'>
                From fast-growing brands to Fortune 50’s.
            </p>

            <NavLink to={navPath} className="content-link" style={{display : navDisplay}}>
                {linkName}
            </NavLink>
        </div>

    </div>
  )
}
