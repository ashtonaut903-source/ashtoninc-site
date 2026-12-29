const PLANS = [
  {
    name: "Lead Rescue",
    price: "$1,500",
    setup: "$500 setup",
    featured: false,
    summary: "Stop losing calls and web leads.",
    features: ["Missed-call text-back", "Fast follow-up on web leads"],
  },
  {
    name: "Growth",
    price: "$2,200",
    setup: "$750 setup",
    featured: true,
    summary: "Keep the job and ask for reviews.",
    features: [
      "Everything in Lead Rescue",
      "Appointment reminders",
      "Google review requests",
    ],
  },
  {
    name: "Full Office",
    price: "$3,000",
    setup: "$1,000 setup",
    featured: false,
    summary: "Follow-up for the whole office.",
    features: [
      "All 5 automations",
      "Works with your current tools",
      "Priority support",
    ],
  },
];

export function Pricing() {
  return (
    <section className="section" id="prices">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Prices</p>
          <h2>Contractor packages</h2>
          <p className="lede">Monthly plans for HVAC, plumbing, and roofing shops. Setup is one time.</p>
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
              <a className={plan.featured ? "btn btn-primary" : "btn btn-secondary"} href="#contact">
                Get a Free Quote
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
