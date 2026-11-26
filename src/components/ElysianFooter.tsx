import { elysianContact, navItems } from "@/data/elysian.data";

export function ElysianFooter() {
  return (
    <footer className="elysian-footer">
      <div className="elysian-container elysian-footer-grid">
        <div>
          <a href="#home" className="elysian-footer-brand">Elysian <span>Farms & Resort</span></a>
          <p>A development by Agrolocale.</p>
        </div>
        <nav>
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="elysian-footer-contact">
          <a href={`tel:${elysianContact.phone.replace(/\s/g, "")}`}>{elysianContact.phone}</a>
          <a href={elysianContact.website} target="_blank" rel="noreferrer">agrolocale.com</a>
        </div>
      </div>
      <div className="elysian-footer-bottom">
        <span>© {new Date().getFullYear()} Elysian Farms & Resort</span>
        <span><a href="/legal/privacy-policy">Privacy Policy</a> · <a href="/legal/terms-of-service">Terms of Use</a></span>
      </div>
    </footer>
  );
}
