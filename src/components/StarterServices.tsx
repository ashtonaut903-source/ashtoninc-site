const SERVICES = [
  {
    name: "Websites",
    price: "from $300 to build, plus $50/month for hosting & updates",
    summary:
      "A modern, mobile-friendly site with your hours, services, reviews, and tap-to-call. Free preview before you pay.",
  },
  {
    name: "Google Business Profile Cleanup",
    price: "from $150 one time",
    summary:
      "Correct hours, photos, phone, and services so you show up and look legit on Google.",
  },
  {
    name: "Missed-Call Text Back",
    price: "Ask for pricing.",
    summary:
      "If you miss a call, the customer instantly gets a text from your business so they don't call a competitor.",
  },
];

export function StarterServices() {
  return (
    <section className="section section-alt" id="starter-services">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Starter Services</p>
          <h2>Simple help for local shops that need to get found and get called back.</h2>
          <p className="lede">
            For any local business in Marshall &amp; Longview, TX — not just contractors.
          </p>
        </div>
        <div className="starter-grid">
          {SERVICES.map((service) => (
            <article key={service.name} className="starter-card">
              <h3>{service.name}</h3>
              <p className="starter-price">{service.price}</p>
              <p className="plan-summary">{service.summary}</p>
            </article>
          ))}
        </div>
        <div className="starter-actions">
          <a className="btn btn-primary" href="#audit">
            Tell us what you need
          </a>
          <a className="starter-sample" href="/demos/honey-hole-cafe">
            See a sample site
          </a>
        </div>
      </div>
    </section>
  );
}
