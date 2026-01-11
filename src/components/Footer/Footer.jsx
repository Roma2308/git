import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-left">
        <p>© 2025 TheMealDB</p>
        <p>Proudly built in the UK 🇬🇧</p>
      </div>

      <div className="footer-center">
        <p className="socials-title">Socials:</p>

        <div className="social-icons">
          <img src="https://store-images.s-microsoft.com/image/apps.30645.9007199266245907.cb06f1f9-9154-408e-b4ef-d19f2325893b.ac3b465e-4384-42a8-9142-901c0405e1bc" alt="" className="social-img" />
          <img src="https://static.promopult.ru/uploads/library/img/twitter.png" alt="" className="social-img" />
          <img src="https://images-eds-ssl.xboxlive.com/image?url=4rt9.lXDC4H_93laV1_eHHFT949fUipzkiFOBH3fAiZZUCdYojwUyX2aTonS1aIwMrx6NUIsHfUHSLzjGJFxxsG72wAo9EWJR4yQWyJJaDaK1XdUso6cUMpI9hAdPUU_FNs11cY1X284vsHrnWtRw7oqRpN1m9YAg21d_aNKnIo-&format=source" alt="" className="social-img" />
        </div>

        <div className="brands">
          <span className="cocktail">TheCocktailDB</span>
          <span className="audio">TheAudioDB</span>
          <span className="sports">TheSportsDB</span>
        </div>
      </div>

      <div className="footer-right">
        <div className="top-links">
          <Link to="">Terms</Link>
          <Link to="">Privacy</Link>
          <Link to="">Contact</Link>
        </div>
        <div className="bottom-link">
          <Link to="">Refunds</Link>
        </div>
      </div>
    </footer>
  )
}
