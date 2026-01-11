import React from 'react'
import "./Card.css"
import { Link } from 'react-router-dom'

function Card({drink}) {
  return (
    <div className='card'>
      <Link to={`/drink/${drink.idDrink}`}>
      <img src={drink.strDrinkThumb}/>
      <h2>{drink.strDrink}</h2> 
      <p>{drink.strArea}</p> 
      </Link>  
    </div>
  )
}

export default Card