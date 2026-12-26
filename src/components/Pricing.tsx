const PLANS = [
  {
    name: "Lead Rescue",
    price: "$1,500",
    setup: "$500 setup",
    featured: false,
    summary: "Stop losing the calls and web leads you already paid to generate.",
    features: ["Missed-call text-back", "Instant web-lead follow-up"],
  },
  {
    name: "Growth",
    price: "$2,200",
    setup: "$750 setup",
    featured: true,
    summary: "Rescue the lead, keep the appointment, and turn finished jobs into reviews.",
    features: [
      "Everything in Lead Rescue",
      "Automated appointment reminders",
      "Google review engine",
    ],
  },
  {
    name: "Full Office",
    price: "$3,000",
    setup: "$1,000 setup",
    featured: false,
    summary: "The full follow-up desk, including collections and the systems you already run.",
    features: [
      "All 5 automations",
      "Custom CRM and dispatch integrations",
      "Priority support",
    ],
  },
];

export function Pricing() {
  return (
    <section className="section section-alt" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Pricing</p>
          <h2>Pick the coverage that matches how many jobs you are leaking.</h2>
          <p className="lede">Month-to-month after setup. No long-term lock-in.</p>
        </div>
        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <article key={plan.name} className={plan.featured ? "price-card featured" : "price-card"}>
              {plan.featured ? <p className="popular">Most Popular</p> : null}
              <h3>{plan.name}</h3>
              <p className="price">
                {plan.price}
                <span>/mo</span>
              </p>
              <p className="setup">{plan.setup}</p>
              <p className="plan-summary">{plan.summary}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className={plan.featured ? "btn btn-primary" : "btn btn-secondary"} href="#audit">
                Book a Free Automation Audit
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
