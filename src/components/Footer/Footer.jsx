import React from 'react'
import "./Footer.css"


function Footer() {
  return (
    <div className='Footer'>

      <div className='built'>
        <h3>© 2025 TheMealDB <br />
          Proudly built in the UK</h3>

        <div className='socials'>
          <div className='children'>
            <p>Socials:
              <img src="https://www.themealdb.com/images/facebook_icon.png" alt="" />
              <img src="https://www.themealdb.com/images/twitter_icon.png" alt="" />
              <img src="https://www.themealdb.com/images/discord_icon.png" alt="" />
            </p>
          </div>


          <img src="https://www.themealdb.com/images/logo-tcdb.png" alt="" />
          <img src="https://www.themealdb.com/images/logo-tadb.png" alt="" />
          <img src="https://www.themealdb.com/images/logo-tsdb.png" alt="" />
        </div>


        <div className='terms'>
          <a className='terms' href="">Terms</a>
          <a className='terms' href="">Privacy</a>
          <a className='terms' href="">Contact</a>
          <a className='terms' href="">Refunds</a>
        </div>

      </div>
    </div>
  )
}

export default Footer
