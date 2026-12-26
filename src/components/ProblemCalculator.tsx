"use client";

import { useMemo, useState } from "react";

const WEEKS_PER_MONTH = 4.33;
const RECOVERY_RATE = 0.35;

function money(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProblemCalculator() {
  const [missedPerWeek, setMissedPerWeek] = useState(8);
  const [jobValue, setJobValue] = useState(2400);

  const result = useMemo(() => {
    const monthlyMissed = missedPerWeek * WEEKS_PER_MONTH;
    const atRisk = monthlyMissed * jobValue;
    const recovered = atRisk * RECOVERY_RATE;
    return { monthlyMissed, atRisk, recovered, annual: recovered * 12 };
  }, [missedPerWeek, jobValue]);

  return (
    <section className="section" id="problem">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">The revenue leak</p>
          <h2>Unanswered calls are $500–$10,000+ jobs walking to the next company.</h2>
          <p className="lede">
            When a tech is on a roof, in a crawlspace, or under a sink, the phone still rings. If
            nobody picks up, that homeowner calls the next listing on Google. Slow follow-up,
            no-shows, and missing reviews make the leak worse.
          </p>
        </div>
        <div className="loss-grid">
          <article>
            <p className="loss-kicker">Missed calls</p>
            <h3>The job is gone before you hear the voicemail.</h3>
            <p>Most homeowners will not wait. They book whoever answers first.</p>
          </article>
          <article>
            <p className="loss-kicker">Slow follow-up</p>
            <h3>Web leads cool off in minutes, not hours.</h3>
            <p>A form fill that sits until evening is usually a job you already lost.</p>
          </article>
          <article>
            <p className="loss-kicker">No-shows & reviews</p>
            <h3>Empty slots and a thin Google profile cost the next job too.</h3>
            <p>Reminders and post-job review requests protect the calendar and the map pack.</p>
          </article>
        </div>
        <div className="calculator">
          <div className="calculator-controls">
            <p className="eyebrow">Missed-Call Revenue Calculator</p>
            <h3>See what recovered calls are worth each month.</h3>
            <label className="slider-field">
              <span>
                Missed calls per week
                <strong>{missedPerWeek}</strong>
              </span>
              <input
                type="range"
                min={1}
                max={40}
                value={missedPerWeek}
                onChange={(event) => setMissedPerWeek(Number(event.target.value))}
              />
            </label>
            <label className="slider-field">
              <span>
                Average job value
                <strong>{money(jobValue)}</strong>
              </span>
              <input
                type="range"
                min={500}
                max={10000}
                step={100}
                value={jobValue}
                onChange={(event) => setJobValue(Number(event.target.value))}
              />
            </label>
            <p className="fine-print">
              Estimate assumes AshtonInc recovers 35% of missed-call opportunities. Your audit uses
              your actual call volume and ticket size.
            </p>
          </div>
          <div className="calculator-result" aria-live="polite">
            <p className="result-label">Monthly revenue recovered</p>
            <p className="result-value">{money(result.recovered)}</p>
            <dl>
              <div>
                <dt>Missed calls / month</dt>
                <dd>{Math.round(result.monthlyMissed)}</dd>
              </div>
              <div>
                <dt>Revenue at risk</dt>
                <dd>{money(result.atRisk)}</dd>
              </div>
              <div>
                <dt>Annual recovered</dt>
                <dd>{money(result.annual)}</dd>
              </div>
            </dl>
            <a className="btn btn-primary" href="#audit">
              Book a Free Automation Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
