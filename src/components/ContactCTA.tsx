import { elysianContact, whatsappUrl } from "@/data/elysian.data";

export function ContactCTA() {
  return (
    <section id="contact" className="elysian-contact">
      <div className="elysian-container">
        <div className="elysian-contact-copy">
          <p className="elysian-kicker">Ready when you are</p>
          <h2>Join the train to luxury living today!</h2>
          <p>Explore land ownership, cottages, greenhouse opportunities and development options at Elysian Farms & Resort.</p>
          <div className="elysian-contact-details">
            <a href={`tel:${elysianContact.phone.replace(/\s/g, "")}`}>☎ {elysianContact.phone}</a>
            <a href={elysianContact.website} target="_blank" rel="noreferrer">◉ agrolocale.com</a>
          </div>
        </div>
        <a
          className="elysian-button elysian-button-gold"
          href={whatsappUrl("Hello, I would like to make a general enquiry about Elysian Farms & Resort.")}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp →
        </a>
      </div>
    </section>
  );
}
