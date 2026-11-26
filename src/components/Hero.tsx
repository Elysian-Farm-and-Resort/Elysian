import { whatsappUrl } from "@/data/elysian.data";

export function Hero() {
  return (
    <section id="home" className="elysian-hero">
      <div className="elysian-hero-media" />
      <div className="elysian-hero-overlay" />
      <div className="elysian-container elysian-hero-content">
        <h1>Elysian<br />Farms & Resort</h1>
        <p className="elysian-hero-tagline">Join the train to luxury living.</p>
        <p className="elysian-hero-copy">
          A destination bringing together farmland ownership, agriculture,
          hospitality, nature and leisure.
        </p>
        <div className="elysian-actions">
          <a className="elysian-button elysian-button-gold" href="#about">Explore Elysian →</a>
          <a
            className="elysian-button elysian-button-outline"
            href={whatsappUrl("Hello, I would like to make an enquiry about Elysian Farms & Resort.")}
            target="_blank"
            rel="noreferrer"
          >
            Enquire Now
          </a>
        </div>
        <div className="elysian-hero-proof" aria-label="Elysian highlights">
          <span><strong>01</strong> Own land</span>
          <span><strong>02</strong> Build your retreat</span>
          <span><strong>03</strong> Live closer to nature</span>
        </div>
      </div>
      <a className="elysian-scroll" href="#about" aria-label="Scroll to About">↓</a>
    </section>
  );
}
