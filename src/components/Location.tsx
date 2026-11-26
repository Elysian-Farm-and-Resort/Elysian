import { landmarks } from "@/data/elysian.data";

export function Location() {
  return (
    <section id="location" className="elysian-section">
      <div className="elysian-container">
        <div className="elysian-location">
          <div className="elysian-train-image" role="img" aria-label="Train and route near Elysian Farms & Resort" />
          <div>
            <p className="elysian-kicker">Location & Landmarks</p>
            <h2>Prime Location. Easy Access.</h2>
            <p className="elysian-location-lead">
              Located along the Ido-Eruwa Expressway, Ibadan, Elysian Farms & Resort
              is positioned close to key landmarks.
            </p>
            <div className="elysian-landmarks">
              {landmarks.map((item) => <span key={item}>⌖ {item}</span>)}
            </div>
            <p className="elysian-estimate">
              Brochure-stated estimates: approximately 20 minutes from Omi-Adio
              Train Station and 40 minutes to Challenge. Travel times should be
              independently verified.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
