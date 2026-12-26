const AUTOMATIONS = [
  {
    number: "01",
    title: "Missed-Call Text-Back",
    body: "The moment a call goes unanswered, the homeowner gets an SMS within seconds. The conversation starts while they are still holding the phone.",
  },
  {
    number: "02",
    title: "Instant Web-Lead Follow-Up",
    body: "Website and form leads get an SMS and email response in under 60 seconds, so the job does not sit in an inbox until tonight.",
  },
  {
    number: "03",
    title: "Automated Appointment Reminders",
    body: "Confirmations and reminders go out before every visit. No-shows drop, and customers can reschedule without tying up the office.",
  },
  {
    number: "04",
    title: "Google Review Engine",
    body: "After the job is complete, the customer gets a review request automatically, so your local ranking keeps climbing without chasing people.",
  },
  {
    number: "05",
    title: "Invoice & Estimate Follow-Up",
    body: "Unpaid quotes and invoices get gentle, timed nudges. You collect more of the work you already sold.",
  },
];

export function Automations() {
  return (
    <section className="section section-alt" id="automations">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Five core automations</p>
          <h2>The office work that should happen even when nobody is at the desk.</h2>
          <p className="lede">
            Each automation is built for field crews: fast, plain-language, and tied to the jobs
            you already run.
          </p>
        </div>
        <ol className="automation-list">
          {AUTOMATIONS.map((item) => (
            <li key={item.number}>
              <span className="automation-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
