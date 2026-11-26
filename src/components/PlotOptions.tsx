import { plots } from "@/data/elysian.data";
import { elysianPricing, formatNaira } from "@/data/elysianPricing";
import { EnquireButton } from "./EnquireButton";

export function PlotOptions() {
  return (
    <section id="land" className="elysian-section elysian-section-warm">
      <div className="elysian-container">
        <div className="elysian-section-heading">
          <div>
            <p className="elysian-kicker">Available plots at</p>
            <h2>Elysian Farms & Resort</h2>
          </div>
          <p>Own a piece of Elysian and create a space designed around your lifestyle and aspirations.</p>
        </div>

        <div className="elysian-card-grid elysian-three">
          {plots.map((plot) => (
            <article className="elysian-offer-card" key={plot.key}>
              <div className="elysian-card-image" style={{ backgroundImage: `url(${plot.image})` }} />
              <div className="elysian-card-body">
                <p className="elysian-card-label">{plot.size}</p>
                <strong>{formatNaira(elysianPricing.plots[plot.key])}</strong>
                <p>{plot.description}</p>
                <EnquireButton offering={`a ${plot.size} plot`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
