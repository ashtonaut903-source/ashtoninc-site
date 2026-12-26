const STEPS = [
  {
    step: "01",
    title: "15-minute audit",
    body: "We look at missed calls, lead response time, no-shows, and reviews, then show the jobs you are leaving on the table.",
  },
  {
    step: "02",
    title: "7-day setup",
    body: "We connect your existing number and tools, write the messages in your voice, and test every path before launch.",
  },
  {
    step: "03",
    title: "Live and booking jobs",
    body: "Missed calls, web leads, reminders, and review requests start running. You stay on the tools. The follow-up happens automatically.",
  },
];

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>From audit to booked jobs in three steps.</h2>
        </div>
        <ol className="steps">
          {STEPS.map((item) => (
            <li key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
