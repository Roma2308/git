import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiClient } from "../../axios/apiClient";
import "./DetailDrink.css";

const IMAGES = "https://www.thecocktaildb.com/images/ingredients";

function DetailDrink() {
  const { id } = useParams();
  const [info, setInfo] = useState({});

  async function getDetailDrink() {
    const res = await apiClient.get(`lookup.php?i=${id}`);
    setInfo(res.data.drinks[0]);
  }

  useEffect(() => {
    getDetailDrink();
  }, [id]);

  function getIngredients(info) {
    const arr = [];
    for (let i = 1; i <= 15; i++) {
      const name = info[`strIngredient${i}`];
      const measure = info[`strMeasure${i}`];
      if (name) arr.push({ name, measure });
    }
    return arr;
  }

  const ingredients = getIngredients(info);

  return (
    <div className="detail-meal">
      <h1 className="title">{info.strDrink}</h1>

      <div className="center">
        <div className="left-photo">
          <img src={info.strDrinkThumb} alt="" />
        </div>

        <div className="ingredients-box">
          <h2>Ingredients</h2>

          <div className="ingredients">
            {ingredients.map((item, index) => (
              <div key={index} className="ingredient-item">
                <img src={`${IMAGES}/${item.name}.png`} />
                <p>{item.measure || ""} {item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="instructions">
        <h1>Instructions</h1>
        <p>{info.strInstructions}</p>
      </div>
    </div>
  );
}

export default DetailDrink;
