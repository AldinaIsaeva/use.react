import React from 'react'
import "./Card.css"
import { Link } from 'react-router-dom'

function Card({data}) {
  return (
    <div className='card'>
      <Link to={`/info/${data.idMeal}`}>
        
      <img src={data.strMealThumb} alt="" />
      <h4>{data.strMeal}</h4>
      
      </Link>

    </div>
  )
}

export default Card
