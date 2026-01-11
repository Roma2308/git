import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "../../axios/apiClient";

function Drink() {
  const { id } = useParams();
  const [drink, setDrink] = useState(null);

  useEffect(() => {
    async function loadDrink() {
      const res = await apiClient.get(`/search.php?f=${id}`);
      setDrink(res.data.drinks[0]);
    }
    loadDrink();
  }, [id]);


  const ingredients = [];
  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`];
    const measure = drink[`strMeasure${i}`];
    if (ing) ingredients.push(`${ing} — ${measure || ""}`);
  }

  return (
    <div className="drink-container">
      <h1>{drink.strDrink}</h1>
      <img src={drink.strDrinkThumb} alt={drink.strDrink} />

      <h2>Ingredients:</h2>
      <ul>
        {ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h2>Instructions:</h2>
      <p>{drink.strInstructions}</p>
    </div>
  );
}

export default Drink;
