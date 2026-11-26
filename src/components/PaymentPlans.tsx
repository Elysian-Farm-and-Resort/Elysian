import { whatsappUrl } from "@/data/elysian.data";

export function PaymentPlans() {
  return (
    <section className="elysian-section">
      <div className="elysian-container">
        <div className="elysian-payment">
          <div>
            <p className="elysian-kicker">Payment Plans</p>
            <h2>Flexible Payment Options.</h2>
          </div>
          <div>
            <p>
              Payment arrangements can be discussed with our team based on the
              selected land, cottage or development opportunity.
            </p>
            <p className="elysian-muted">
              Contact our team to discuss available payment arrangements,
              instalments, duration and final payment requirements.
            </p>
            <a
              className="elysian-button elysian-button-gold"
              href={whatsappUrl("Hello, I would like to discuss available payment arrangements for Elysian Farms & Resort.")}
              target="_blank"
              rel="noreferrer"
            >
              Discuss Payment Options →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
