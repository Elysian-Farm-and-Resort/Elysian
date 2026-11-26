import { amenities } from "@/data/elysian.data";

export function Amenities() {
  return (
    <section id="amenities" className="elysian-section elysian-section-warm">
      <div className="elysian-container">
        <div className="elysian-section-heading">
          <div>
            <p className="elysian-kicker">Resort Amenities</p>
            <h2>Relax. Explore. Enjoy.</h2>
          </div>
          <p>A complete resort experience for individuals, families and visitors.</p>
        </div>
        <div className="elysian-amenities">
          {amenities.map((item, index) => (
            <div key={item}>
              <span aria-hidden="true">{["✦","◉","☼","◇"][index % 4]}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
