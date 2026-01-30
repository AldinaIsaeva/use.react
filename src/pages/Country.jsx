import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Card from '../components/Card/Card'

const API = "https://www.themealdb.com/api/json/v1/1/filter.php?a="

function Country() {
  const {value} = useParams()
  const [food, setFood] = useState([])

async function getMealByCountry() {
  try {
    const res = await axios.get(API+value)
    console.log(res);
    setFood(res.data.meals) 
    
  } catch (error) {
    console.log(error); 
  }
}

useEffect(() => {
  getMealByCountry()
}, [value])


  return (
    <div>
      <div className='home'>
        {
          food.map((item) => (
            <Card key={item.idMeal} data={item} />
          ))
        }
      </div>
    </div>
  )
}

export default Country