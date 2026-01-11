import React from "react";
import "./Header.css";
import { useNavigate } from "react-router-dom";
function Header() {
  // const [text, setText] = useState("");
  // const navigate = useNavigate()
  // const searchMeal = (e) => {
  //   if (e.keyCode == 13) {
  //       navigate(`/sirch/${text}`)
  //   }
  // };
  return (
    <div className="head-container">
      <img src="https://www.thecocktaildb.com/images/logo.png" alt="" />
      <div className="trio">
        <button className="btn-1">Home</button>
        <button className="btn-2">API</button>
        <input
          // value={text}
          // onChange={(e) => setText(e.target.value)}
          type="text"
          className="search"
          placeholder="Search"
          // onKeyDown={searchMeal}
        />
      </div>
    </div>
  );
}

export default Header;
