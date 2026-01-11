import { Link } from "react-router-dom";
import "./Alf.css";

function Alf() {
    const bukva = [
        "A /", "B /", "C /", "D /", "E /", "F /", "G /", "H /", "I /", "J /",
        "K /", "L /", "M /", "N /", "O /", "P /", "Q /", "R /", "S /", "T /",
        "U /", "V /", "W /", "X /", "Y /", "Z /"
    ];

    return (
        <div className="search-container">
            <h2 className="search-title">Browse By Name</h2>

            <div className="letters-wrapper">
                {bukva.map((b) => {
                    const letter = b[0]
                    return (
                        <Link
                            to={`/bukva/${letter}`}
                            key={letter}
                            className="letter-link"
                        >
                            {b}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

export default Alf
