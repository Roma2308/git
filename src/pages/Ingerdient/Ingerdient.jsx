import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiClient } from "../../axios/apiClient";
import "./Ingerdient.css";

function Ingredient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ingredient, setIngredient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadIngredient() {
      setLoading(true);
      try {
        const res = await apiClient.get(`/lookup.php?iid=${id}`);
        if (res.data.ingredients && res.data.ingredients.length > 0) {
          setIngredient(res.data.ingredients[0]);
        } else {
          setIngredient(null);
        }
      } catch (err) {
        console.log("ERROR:", err);
        setIngredient(null);
      } finally {
        setLoading(false);
      }
    }

    loadIngredient();
  }, [id]);

  function nextIngredient() {
    navigate(`/ing/${Number(id) + 1}`);
  }

  function prevIngredient() {
    if (Number(id) > 1) {
      navigate(`/ing/${Number(id) - 1}`);
    }
  }

  if (loading) return <h2>Loading...</h2>;
  if (!ingredient) return <h2>Ингредиент не найден</h2>;

  return (
    <div className="ingredient-container">
      <div className="image-wrapper">
        {/* Стрелка влево */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Arrow_left_font_awesome.svg/512px-Arrow_left_font_awesome.svg.png"
          alt="Prev"
          className="arrow left-arrow"
          onClick={prevIngredient}
        />

        {/* Картинка ингредиента */}
        <img
          className="ingredient-image"
          src={`https://www.thecocktaildb.com/images/ingredients/${ingredient.strIngredient}.png`}
          alt={ingredient.strIngredient}
        />

        {/* Стрелка вправо */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Arrow_right_font_awesome.svg/512px-Arrow_right_font_awesome.svg.png"
          alt="Next"
          className="arrow right-arrow"
          onClick={nextIngredient}
        />
      </div>

      <div className="ingredient-info">
        <h1 className="ingredient-title">{ingredient.strIngredient}</h1>
        <p className="ingredient-description">
          {ingredient.strDescription}
        </p>
      </div>
    </div>
  )
}

export default Ingredient
