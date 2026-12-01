import { useNavigate } from "react-router-dom";

const STARS = [
  { top: "8%", left: "12%", size: 2, delay: "0s", duration: "3.2s" },
  { top: "14%", left: "28%", size: 1.5, delay: "0.4s", duration: "2.8s" },
  { top: "6%", left: "46%", size: 2.5, delay: "1.1s", duration: "3.6s" },
  { top: "18%", left: "62%", size: 1.5, delay: "0.2s", duration: "2.4s" },
  { top: "10%", left: "78%", size: 2, delay: "1.6s", duration: "3.1s" },
  { top: "22%", left: "88%", size: 1.5, delay: "0.8s", duration: "2.9s" },
  { top: "28%", left: "18%", size: 1.5, delay: "1.3s", duration: "3.4s" },
  { top: "32%", left: "38%", size: 2, delay: "0.6s", duration: "2.6s" },
  { top: "26%", left: "55%", size: 1.5, delay: "1.9s", duration: "3.8s" },
  { top: "35%", left: "72%", size: 2.5, delay: "0.3s", duration: "2.7s" },
  { top: "40%", left: "8%", size: 1.5, delay: "1.4s", duration: "3.3s" },
  { top: "12%", left: "91%", size: 2, delay: "2.1s", duration: "3s" },
  { top: "48%", left: "24%", size: 1.5, delay: "0.9s", duration: "2.5s" },
  { top: "16%", left: "5%", size: 2, delay: "1.7s", duration: "3.5s" },
  { top: "44%", left: "84%", size: 1.5, delay: "0.5s", duration: "2.8s" },
  { top: "52%", left: "48%", size: 2, delay: "1.2s", duration: "3.2s" },
  { top: "7%", left: "67%", size: 1.5, delay: "2.3s", duration: "2.9s" },
  { top: "38%", left: "95%", size: 2, delay: "0.7s", duration: "3.7s" },
];

function CelestialSky() {
  return (
    <div className="celestial-sky" aria-hidden="true">
      <div className="celestial-mist celestial-mist--left" />
      <div className="celestial-mist celestial-mist--right" />
      <div className="celestial-crescent" />
      {STARS.map((star, index) => (
        <span
          key={index}
          className="celestial-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}

function HeroContent() {
  const navigate = useNavigate();

  return (
    <div className="heros-content">
      <h1 className="the-veil-logo">THE VEIL</h1>
      <h5 className="homepage-tagline">A Celestial Cocktail Experience</h5>
      <button
        className="book-now-bttn"
        onClick={() => navigate("/reservations")}
      >
        Book Now
      </button>
    </div>
  );
}

function Heros() {
  return (
    <>
      <CelestialSky />

      <section className="homepage-desktop-container">
        <div className="heros-desktop-container">
          <HeroContent />
        </div>
      </section>

      <section className="mobile-homepage-version">
        <div className="heros-mobile-container">
          <HeroContent />
        </div>
      </section>
    </>
  );
}

export default Heros;
