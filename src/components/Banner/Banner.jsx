import React from 'react'
import "./Banner.css"
import { Link } from 'react-router-dom'

function Banner() {
  return (
    <main className='Banner'>

      <div className='welcome'>
        <img className='lagman' src="https://www.themealdb.com/images/meal-icon.png" alt="" />
        <div className='anyone'>
          <h1>Welcome to TheMealDB</h1> <br />

          <p>Welcome to TheMealDB: An open, crowd-sourced database of recipes from around the world. <br />
            We offer a <span className='span'>free recipe API</span> for anyone wanting to use it, with additional premium
            features if required.</p> <br />

          <button className='free'>Free API</button>
          <button className='premium'>Go Premium</button> <br /> <br />

          <p>Click above to upgrade the free Recipe API to premium for <span className='span'>$10 lifetime one-off</span> <br />
            293 premium supporters</p>
        </div>

        <img className='lagman' src="https://www.themealdb.com/images/meal-icon.png" alt="" />


      </div>
      <div className='width'></div> <br /> <br />

      <div className='total'>
        <input className='aruu' type="text" placeholder='Search for a Meal...' /> <br /> <br />
      </div>

      <div className='ingredient'>

        <p>☕️ Total Meals: 555</p>

        <p> 🍖Total Ingredients: 806</p>

        <p> 📄Meal icon Images: 555</p>

      </div> <br /> <br />  

        <div className='width'></div>

        <h1 className='late'>Latest Meals</h1>

    </main>
  )
}

export default Banner