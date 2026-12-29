const STEPS = [
  {
    step: "1",
    title: "Tell us what you need",
    body: "Send a short note. We will reply with a clear next step.",
  },
  {
    step: "2",
    title: "See it before you pay",
    body: "For a website, you get a free preview. For other work, we show the plan first.",
  },
  {
    step: "3",
    title: "We set it up",
    body: "Once you say yes, we finish the work and keep it running.",
  },
];

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>Three simple steps</h2>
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
