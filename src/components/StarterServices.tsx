const SERVICES = [
  {
    name: "Websites",
    price: "from $300 to build, plus $50/month for hosting & updates",
    points: [
      "Mobile-friendly site with hours, services, and reviews",
      "Tap-to-call button for customers",
      "Free preview before you pay",
    ],
  },
  {
    name: "Google Business Profile Cleanup",
    price: "from $150 one time",
    points: [
      "Fix hours, photos, phone, and services",
      "Help people find you and trust the listing",
    ],
  },
  {
    name: "Missed-Call Text Back",
    price: "Ask for pricing.",
    points: [
      "If you miss a call, the customer gets a text from your business",
      "They can reply instead of calling the next shop",
    ],
  },
];

export function StarterServices() {
  return (
    <section className="section section-alt" id="services">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2>Starter services and prices</h2>
          <p className="lede">For any local business in Marshall &amp; Longview, TX.</p>
        </div>
        <div className="starter-grid">
          {SERVICES.map((service) => (
            <article key={service.name} className="starter-card">
              <h3>{service.name}</h3>
              <p className="starter-price">{service.price}</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="starter-actions">
          <a className="btn btn-primary" href="#contact">
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
