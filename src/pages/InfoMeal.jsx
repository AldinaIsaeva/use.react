import React, { useState, useEffect } from 'react'
import "../Styles/info.css"
import { useParams } from 'react-router-dom'
import axios from 'axios'

const API = "https://www.themealdb.com/api/json/v1/1/lookup.php?i="
const IMAGE_API = "https://www.themealdb.com/images/ingredients"

function InfoMeal() {
  const { id } = useParams()
  const [meal, setMeal] = useState({})

  async function getMealById() {
    try {
      const res = await axios.get(API + id)
      console.log(res);
      setMeal(res.data.meals[0])

    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    getMealById()
  }, [id])

  let array = []

  for (let i = 1; i <= 20; i++) {
    let strName = meal["strIngredient" + i]

    if (strName) {
      array.push({ name: strName })
    }
  }


  let textIns = meal?.strInstructions?.split(",")

  console.log(textIns);


  return (
    <div className="info-wrapper">

      <h1 className="title">{meal.strMeal}</h1>

      <div className="content">

        <div className="left-box">
          <img
            className="meal-img"
            src={meal.strMealThumb}
            alt="" />
          <p className="tags">No Tags</p>
        </div>

        <div className="ingredients">
          {/* <div className="item">
            <img src="https://www.themealdb.com/images/ingredients/water.png" alt="" />
            <p>1 cup Water</p>
          </div> */}

          {
            array.map((item, index) => (
              <div key={index} className="item">
                <img src={`${IMAGE_API}/${item.name}.png`} alt="" />
                <p>{item.name}</p>
              </div>
            ))
          }

        </div>
      </div>

      {/* INSTRUCTIONS */}
      <div className="instructions">
        <h2>Instructions</h2>
        {
          textIns.map((item, index) => (
            <p key={index}>{item}</p>
          ))
        }
      </div>
    </div>
  )
}

export default InfoMeal
