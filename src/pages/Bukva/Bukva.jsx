import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "../../axios/apiClient";
import ProductList from "../../components/ProductList/ProductList";

function Bukva() {
  const { letter } = useParams()
  const [drinks, setDrinks] = useState([]);

  async function getDrinks() {
    try {
      const res = await apiClient.get(`search.php?f=${letter}`);
      setDrinks(res.data.drinks)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (letter) getDrinks();
  }, [letter]);


  return (
    <>
      <h1>Browse Cocktails "{letter}"</h1>
      <ProductList data={drinks} />
    </>
  );
}

export default Bukva;
