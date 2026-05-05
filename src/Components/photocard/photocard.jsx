import React from 'react'
import './photocard.css'

export default function Photocard({photoImg,Name,Destination}) {
  return (
    <div className='photo-card'>
        <img src= {photoImg} alt=""  className='photo-card-img'/>
        <h1 className='photo-card-name'>{Name}</h1>
        <h2 className='photo-card-designation'>{Destination}</h2>
    </div>
  )
}
