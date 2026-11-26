import { coreValues } from "@/data/elysian.data";

export function About() {
  return (
    <section id="about" className="elysian-section">
      <div className="elysian-container">
        <div className="elysian-about-grid">
          <div className="elysian-photo elysian-farm-photo" role="img" aria-label="Elysian agricultural farmland" />
          <div className="elysian-about-copy">
            <p className="elysian-kicker">About Agrolocale</p>
            <h2>Building a Greater Agricultural Future</h2>
            <p>
              Agrolocale is an innovative agro-realty company established in 2024,
              bridging the gap between farmland ownership, agricultural investment
              and farm resort development.
            </p>
            <div className="elysian-about-panels">
              <article>
                <span>◉</span>
                <h3>Our Vision</h3>
                <p>To be the go-to company in Africa and the world for everything agro purchase, investment, research and technology.</p>
              </article>
              <article>
                <span>◎</span>
                <h3>Our Mission</h3>
                <p>To produce as many farmland owners as possible within premium farm estate developments for food security and sufficiency.</p>
              </article>
            </div>
          </div>
        </div>
        <div className="elysian-values">
          <strong>Our Core Values</strong>
          <span>{coreValues.join(" · ")}</span>
        </div>
      </div>
    </section>
  );
}
