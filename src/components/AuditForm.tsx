"use client";

import { FormEvent, useState } from "react";
import { TRADES } from "@/lib/audit";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

type Status = "idle" | "submitting" | "success" | "error";

export function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          company: String(data.get("company") ?? ""),
          trade: String(data.get("trade") ?? ""),
          contact: String(data.get("contact") ?? ""),
          monthlyMissedCalls: Number(data.get("monthlyMissedCalls")),
          website: String(data.get("website") ?? ""),
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setError(payload.error || "Something went wrong. Please try again.");
        return;
      }
      setFirstName(name.split(" ")[0] || name);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <section className="section section-alt" id="contact">
      <div className="wrap audit-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Get a free quote</h2>
          <p className="lede">
            Tell us about your business. We will reply with a simple next step.
          </p>
          <ul className="audit-points">
            <li>No cost to ask.</li>
            <li>Website previews are free.</li>
            <li>We keep the reply short and clear.</li>
          </ul>
          <p className="contact-phone">
            Prefer to call?{" "}
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
          </p>
        </div>
        <div className="audit-card">
          {status === "success" ? (
            <div className="confirm" role="status">
              <p className="eyebrow">Request received</p>
              <h3>Thanks{firstName ? `, ${firstName}` : ""}. Your audit request is in.</h3>
              <p>
                AshtonInc has your details. We will reach out to schedule the 15-minute audit and
                walk through the missed-call numbers with you.
              </p>
              <button className="btn btn-secondary" type="button" onClick={() => setStatus("idle")}>
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required maxLength={80} />
              </label>
              <label>
                Company name
                <input name="company" type="text" autoComplete="organization" required maxLength={120} />
              </label>
              <label>
                Trade
                <select name="trade" required defaultValue="">
                  <option value="" disabled>
                    Select trade
                  </option>
                  {TRADES.map((trade) => (
                    <option key={trade} value={trade}>
                      {trade}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Phone or email
                <input name="contact" type="text" autoComplete="tel" required maxLength={120} />
              </label>
              <label>
                Monthly missed-call estimate
                <input
                  name="monthlyMissedCalls"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={1000}
                  required
                />
              </label>
              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
              {status === "error" ? (
                <p className="form-error" role="alert">
                  {error}
                </p>
              ) : null}
              <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Get a Free Quote"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
