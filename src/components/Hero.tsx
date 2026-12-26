export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">HVAC · Plumbing · Roofing</p>
          <h1>Capture every missed call. Book more jobs automatically.</h1>
          <p className="lede">
            AshtonInc installs the follow-up system home service companies use to stop losing
            revenue to unanswered calls, slow web-lead response, no-shows, and forgotten Google
            reviews.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#audit">
              Book a Free Automation Audit
            </a>
            <a className="btn btn-secondary" href="#pricing">
              See Pricing
            </a>
          </div>
          <ul className="hero-proof">
            <li>Works with your existing number</li>
            <li>Live in 7 days</li>
            <li>Month-to-month after setup</li>
          </ul>
        </div>
        <aside className="hero-panel" aria-label="Example missed-call recovery">
          <div className="panel-top">
            <span>Live rescue</span>
            <span className="live-dot">On a job site</span>
          </div>
          <div className="call-card">
            <p className="call-kicker">Incoming call · 2:14 PM</p>
            <p className="call-name">Homeowner · AC not cooling</p>
            <p className="call-status">Missed while the crew was on a roof</p>
          </div>
          <div className="sms-thread">
            <p className="sms out">
              Sorry we missed you — this is Northline Heating. Reply with the issue and we’ll get a
              tech on the calendar.
            </p>
            <p className="sms in">AC is blowing warm. Can someone come today?</p>
            <p className="sms out">Yes. We have 4:30–6:00 PM open. Reply YES to lock it in.</p>
          </div>
          <div className="booked-card">
            <p className="booked-label">Job booked</p>
            <p>Today · 4:30 PM · $1,850 diagnostic + repair</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
