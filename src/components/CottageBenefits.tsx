import { cottageBenefits } from "@/data/elysian.data";

export function CottageBenefits() {
  return (
    <section className="elysian-section elysian-section-dark">
      <div className="elysian-container">
        <div className="elysian-section-heading">
          <div>
            <p className="elysian-kicker">Why Aduke Cottages</p>
            <h2>More than a cottage.</h2>
          </div>
          <p>A country-living experience connected to nature, agriculture and curated resort experiences.</p>
        </div>
        <div className="elysian-benefit-grid">
          {cottageBenefits.map(([title, description], index) => (
            <article key={title}>
              <span className="elysian-benefit-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
