import React from 'react'
import { alfa } from '../../Data/List'
import { Link } from 'react-router-dom'

function Alfabet() {
  return (
    <div className='bukva'>
      {
        alfa.map((item) => (
            <Link key={item.key}>{item.title}
            <span className='spen'>   /</span>
            </Link> 
            
        ))
      }
    </div>
  )
}

export default Alfabet
