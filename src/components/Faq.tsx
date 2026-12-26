const FAQS = [
  {
    q: "Is there a long-term contract?",
    a: "No. After the one-time setup, service is month-to-month. You can cancel without a long-term lock-in.",
  },
  {
    q: "Will this work with my existing phone number?",
    a: "Yes. Missed-call text-back and reminders run on the business number your customers already call. You do not need a new public number.",
  },
  {
    q: "Do I have to switch CRMs or dispatch software?",
    a: "No. Lead Rescue and Growth work alongside the tools you already use. Full Office includes custom CRM and dispatch integrations when you want the systems connected.",
  },
  {
    q: "How fast can we go live?",
    a: "Most shops are live in 7 days after the 15-minute audit. We write the messages, connect the number, and test every path before launch.",
  },
  {
    q: "What happens if a lead comes in after hours?",
    a: "The automations run nights, weekends, and while the crew is on a job. The homeowner gets a response immediately, and your team sees the conversation when they are back.",
  },
  {
    q: "Is this only for HVAC companies?",
    a: "AshtonInc is built for HVAC, plumbing, and roofing. If you run another home service trade, request an audit and we will tell you quickly whether the system fits.",
  },
];

export function Faq() {
  return (
    <section className="section section-alt" id="faq">
      <div className="wrap faq-wrap">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Questions contractors ask before they book the audit.</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
