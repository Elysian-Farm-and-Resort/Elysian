import { ElysianNavbar } from "./ElysianNavbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { PlotOptions } from "./PlotOptions";
import { Greenhouse } from "./Greenhouse";
import { BuildingOptions } from "./BuildingOptions";
import { AdukeCottages } from "./AdukeCottages";
import { CottageBenefits } from "./CottageBenefits";
import { PaymentPlans } from "./PaymentPlans";
import { Amenities } from "./Amenities";
import { Location } from "./Location";
import { ContactCTA } from "./ContactCTA";
import { EnquiryForm } from "./EnquiryForm";
import { ElysianFooter } from "./ElysianFooter";

export function ElysianLandingPage() {
  return (
    <main className="elysian-page">
      <ElysianNavbar />
      <Hero />
      <About />
      <PlotOptions />
      <Greenhouse />
      <BuildingOptions />
      <AdukeCottages />
      <CottageBenefits />
      <PaymentPlans />
      <Amenities />
      <Location />
      <section className="elysian-section elysian-enquiry-section">
        <div className="elysian-container">
          <div className="elysian-section-heading">
            <div>
              <p className="elysian-kicker">Make an enquiry</p>
              <h2>Let&apos;s talk about your Elysian.</h2>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <ContactCTA />
      <ElysianFooter />
    </main>
  );
}
