import React, { useEffect, useState } from "react";
import { apiClient } from "../../axios/apiClient";
import ProductList from "../../components/ProductList/ProductList";
import Man from "../../components/Man/Man";
import Alf from "../../components/Alf/Alf";

function Home() {
  const [pop, setPop] = useState([]);

  async function getPopular() {
    try {
      const res = await apiClient.get("/search.php?f=a");
      console.log("API:", res.data);

      setPop(res.data.drinks || []); 
    } catch (err) {
      console.log("API ERROR:", err);
      setPop([]);
    }
  }

  useEffect(() => {
    getPopular();
  }, []);

  return (
    <div>
      <Man />
      <ProductList data={pop} />
      <Alf />
    </div>
  );
}

export default Home;
