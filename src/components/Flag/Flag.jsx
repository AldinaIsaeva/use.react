import React from 'react'
import { flags } from '../../Data/List'
import {Link} from "react-router-dom"
import "./Flag.css"


const API_IMAGE = "https://www.themealdb.com/images/icons/flags/big/64"
function Flag() {
  return (
    <div className='Flag'>
      {
        flags.map((item) => (
            <Link to={`/country/${item.title}`}>
            <img src={`${ API_IMAGE}/${item.img}.png`} alt="" /> 
            </Link>
        ))
      }
    </div>
  )
}

export default Flag