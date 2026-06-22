import "./Hero.css";
import{Link} from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Every thought deserves a beautiful home.</h1>

        <p>
          Write • Reflect • Grow • Remember
        </p>

        <Link to="/journal">
          <button className="hero-btn">
            🌸 Begin Today's Journal
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Hero;