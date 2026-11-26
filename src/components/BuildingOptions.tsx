import { developments } from "@/data/elysian.data";
import { elysianPricing, formatNaira } from "@/data/elysianPricing";
import { EnquireButton } from "./EnquireButton";

export function BuildingOptions() {
  return (
    <section className="elysian-section elysian-section-warm">
      <div className="elysian-container">
        <div className="elysian-section-heading">
          <div>
            <p className="elysian-kicker">Building interests on the plots</p>
            <h2>Create & Build Your Vision.</h2>
          </div>
          <p>Explore development opportunities within Elysian Farms & Resort.</p>
        </div>
        <div className="elysian-card-grid elysian-four">
          {developments.map((item) => (
            <article className="elysian-development-card" key={item.key}>
              <div className="elysian-development-image" style={{ backgroundImage: `url(${item.image})` }} />
              <div>
                <h3>{item.title}</h3>
                <strong>{formatNaira(elysianPricing.developments[item.key])}</strong>
                <p>{item.description}</p>
                <EnquireButton offering={item.title} />
              </div>
            </article>
          ))}
        </div>
        <p className="elysian-disclaimer">
          All developments and building plans are subject to Elysian Farms & Resort&apos;s approved guidelines, standards and regulations.
        </p>
      </div>
    </section>
  );
}
