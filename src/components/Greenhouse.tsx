import { greenhouseDeliverables, whatsappUrl } from "@/data/elysian.data";
import { elysianPricing, formatNaira } from "@/data/elysianPricing";

export function Greenhouse() {
  return (
    <section className="elysian-section">
      <div className="elysian-container">
        <div className="elysian-greenhouse">
          <div className="elysian-greenhouse-image" role="img" aria-label="Greenhouse farming at Elysian" />
          <div className="elysian-greenhouse-copy">
            <p className="elysian-kicker">Greenhouse Lease Opportunity</p>
            <h2>{formatNaira(elysianPricing.greenhouse.annualLease)} <small>per annum</small></h2>
            <p>Lease a greenhouse plot and enjoy the following deliverables.</p>
            <div className="elysian-check-grid">
              {greenhouseDeliverables.map((item) => <span key={item}>✓ {item}</span>)}
            </div>
            <a
              className="elysian-button elysian-button-green"
              href={whatsappUrl("Hello, I am interested in the greenhouse lease opportunity at Elysian Farms & Resort.")}
              target="_blank"
              rel="noreferrer"
            >
              Enquire About Greenhouse →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
