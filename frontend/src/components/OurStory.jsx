import { Link } from "react-router-dom";

function OurStory() {
  return (
    <main className="our-story-container">
      <header className="our-story-hero">
        <p className="our-story-eyebrow">THE VEIL</p>
        <h1>Our Story</h1>
        <p className="our-story-intro">
          A celestial cocktail bar where nightfall feels intentional — soft light,
          crafted pours, and evenings that linger just beyond the everyday.
        </p>
        <div className="our-story-ornament" aria-hidden="true" />
      </header>

      <figure className="our-story-atmosphere">
        <img
          src="/images/the-veil-desktop-background.png"
          alt="The Veil lounge overlooking a moonlit celestial nightscape"
        />
        <figcaption>
          Step through the veil — from the noise of the day into a quieter,
          starlit kind of night.
        </figcaption>
      </figure>

      <section className="our-story-content">
        <section className="our-story-section">
          <p className="our-story-label">Welcome</p>
          <h3>Where the Night Comes Alive</h3>
          <p>
            THE VEIL was created for people who love a beautifully made drink
            and an atmosphere that feels a little otherworldly. Inspired by the
            mystery of midnight — crescent moons, soft gold light, and the hush
            between conversations — our bar is a place to arrive, settle in, and
            let the evening unfold.
          </p>
          <p>
            Whether you are meeting friends, sharing something intimate, or
            celebrating a moment worth remembering, we invite you to explore our
            cocktail menu and find the pour that belongs to your night.
          </p>
        </section>

        <section className="our-story-pillars" aria-label="What defines The Veil">
          <article className="our-story-pillar">
            <h4>Atmosphere</h4>
            <p>
              Dark navy tones, warm gold accents, and a celestial calm that makes
              every seat feel like a late-night escape.
            </p>
          </article>
          <article className="our-story-pillar">
            <h4>Craft</h4>
            <p>
              Signature creations and timeless classics, balanced with care —
              from The Blue Veil to an Espresso Martini after dark.
            </p>
          </article>
          <article className="our-story-pillar">
            <h4>Moments</h4>
            <p>
              Hospitality that stays unhurried. Good company, small plates, and
              drinks meant to be savoured, not rushed.
            </p>
          </article>
        </section>

        <section className="our-story-section">
          <p className="our-story-label">Our Philosophy</p>
          <h3>Every Drink Has Its Moment</h3>
          <p>
            Cocktails are at the heart of everything we do. From distinctive
            signature serves to familiar classics, each glass is an invitation to
            experience something considered — thoughtful ingredients, balanced
            flavours, and careful craftsmanship.
          </p>
          <p>
            It is about more than what is in the glass. It is about the feeling
            of crossing into night: the first sip, the soft glow, and the
            conversations that stretch a little longer under The Veil.
          </p>
        </section>

        <section className="our-story-section">
          <p className="our-story-label">The Experience</p>
          <h3>Your Evening, Your Way</h3>
          <p>
            Come for a cocktail at the bar, share drinks and small plates with
            friends, or make a full evening of discovering the menu. However you
            choose to spend your time, THE VEIL is a place to unwind, connect,
            and enjoy the quieter magic of the night.
          </p>
        </section>
      </section>

      <section className="our-story-cta">
        <p className="our-story-cta-text">
          Ready to step into the night?
        </p>
        <div className="our-story-cta-actions">
          <Link to="/reservations" className="our-story-cta-button">
            Book a Table
          </Link>
          <Link to="/menus" className="our-story-cta-link">
            Explore the Menu
          </Link>
        </div>
      </section>
    </main>
  );
}

export default OurStory;
