import { cottageOptions, whatsappUrl } from "@/data/elysian.data";
import { elysianPricing, formatNaira } from "@/data/elysianPricing";
import { EnquireButton } from "./EnquireButton";

export function AdukeCottages() {
  return (
    <section id="cottages" className="elysian-section">
      <div className="elysian-container">
        <div className="elysian-cottage-intro">
          <div className="elysian-cottage-image" role="img" aria-label="Aduke nature cottages" />
          <div>
            <p className="elysian-kicker">Aduke Cottages</p>
            <h2>Premium 1, 2 & 3 Bedroom Nature Cottages.</h2>
            <p>
              Aduke Cottages is a premium farm resort development with 1, 2 and
              3 bedroom cottages for people who love country living, connection
              to nature and fresh food grown on the farm.
            </p>
          </div>
        </div>

        <div className="elysian-cottage-pricing">
          {cottageOptions.map((item) => (
            <article key={item.key} className="elysian-cottage-card">
              <div className="elysian-card-image" style={{ backgroundImage: `url(${item.image})` }} />
              <div>
                <h3>{item.title}</h3>
                <strong>{formatNaira(elysianPricing.cottages[item.key])}</strong>
                <p>Payment arrangements available on enquiry.</p>
                <EnquireButton offering={`the ${item.title}`} />
              </div>
            </article>
          ))}
        </div>

        <a
          className="elysian-inline-link"
          href={whatsappUrl("Hello, I am interested in Aduke Cottages at Elysian Farms & Resort. Please provide pricing and payment details.")}
          target="_blank"
          rel="noreferrer"
        >
          Ask about Aduke Cottages →
        </a>
      </div>
    </section>
  );
}
