import React, { useEffect, useState } from "react";
import "./Man.css";
import { useNavigate } from "react-router-dom";

function Man() {
    const [text, setText] = useState("");
    const navigate = useNavigate()
    const searchMeal = (e) => {
        if (e.keyCode == 13) {
            navigate(`/search/${text}`)
        }
    }

    return (
        <div className="gat">
            <div className="gat-2">
                <img src="https://www.thecocktaildb.com/images/cocktail_left.png" alt="" className="bowl left" />

                <header className="hero-header">
                    <h1>Welcome to TheCoctailDB</h1>

                    <p className="lead">
                        An open, crowd-sourced database of drinks and cocktails from around the world.
                        We also offer a <span className="accent">free recipe API</span> for anyone wanting to use it.
                    </p>

                    <div className="cta-row">
                        <button className="btn primary">Free API</button>
                        <button className="btn secondary">Go Premium</button>
                    </div>

                    <p className="subtle">
                        Click above to upgrade the free Cocktail API to premium for
                        <span className="price"> $10 lifetime one-off</span>
                        <br />Currently 248 supporters.
                    </p>
                </header>

                <img src="https://www.thecocktaildb.com/images/cocktail_right.png" alt="" className="bowl right" />
            </div>

            <hr />

            <div className="search-row">

                <input
                    className="search-input"
                    placeholder="Search for a Meal..."
                    onKeyDown={searchMeal}
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                />
            </div>

            <div className="stats">
                <span><img src="https://www.thecocktaildb.com/images/icons/cocktail-logo.png" alt="" /> <strong>Total Drinks:</strong> 636</span>
                <span><img src="https://www.thecocktaildb.com/images/transparent.png" alt="" /> <strong>Total Ingredients:</strong> 489</span>
                <span><img src="https://www.thecocktaildb.com/images/icons/image2.png" alt="" /> <strong>Images:</strong> 636(93cc)</span>
            </div>

            <hr />
            <h1>{text}</h1>
        </div>
    );
}

export default Man