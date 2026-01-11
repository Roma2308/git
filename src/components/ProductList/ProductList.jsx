import { Link } from "react-router-dom";
import "./ProductList.css";

function ProductList({ data }) {
  return (
    <div className="latest-drinks">
      <h1>Latest Drinks</h1>

      <div className="product-list">
        {data?.map((item) => (
          <Link
            key={item.idDrink}
            to={`/drink/${item.idDrink}`}
            className="card-coc"
          >
            <img src={item.strDrinkThumb} alt={item.strDrink} />
            <h2>{item.strDrink}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
