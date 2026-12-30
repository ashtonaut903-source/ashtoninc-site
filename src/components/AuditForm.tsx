"use client";

import { FormEvent, useMemo, useState } from "react";
import { SERVICES, needsMissedCalls } from "@/lib/audit";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

type Status = "idle" | "submitting" | "success" | "error";

export function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const showMissedCalls = useMemo(() => needsMissedCalls(selectedServices), [selectedServices]);

  function toggleService(service: string) {
    setSelectedServices((current) =>
      current.includes(service) ? current.filter((item) => item !== service) : [...current, service],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    setStatus("submitting");
    setError("");

    if (selectedServices.length === 0) {
      setStatus("error");
      setError("Choose what you need.");
      return;
    }

    const missedRaw = String(data.get("monthlyMissedCalls") ?? "").trim();

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          company: String(data.get("company") ?? ""),
          contact: String(data.get("contact") ?? ""),
          services: selectedServices,
          businessType: String(data.get("businessType") ?? ""),
          message: String(data.get("message") ?? ""),
          monthlyMissedCalls: showMissedCalls && missedRaw !== "" ? Number(missedRaw) : null,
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
      setSelectedServices([]);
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
          <h2>Get a Free Quote</h2>
          <p className="lede">Tell us about your business. We will reply with a simple next step.</p>
          <ul className="audit-points">
            <li>No cost to ask.</li>
            <li>Website previews are free.</li>
            <li>We keep the reply short and clear.</li>
          </ul>
          <p className="contact-phone">
            Prefer to call? <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
          </p>
        </div>
        <div className="audit-card">
          {status === "success" ? (
            <div className="confirm" role="status">
              <p className="eyebrow">Request received</p>
              <h3>Thanks{firstName ? `, ${firstName}` : ""}. Your quote request is in.</h3>
              <p>AshtonInc has your details. We will reply with a simple next step.</p>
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
                Business name
                <input name="company" type="text" autoComplete="organization" required maxLength={120} />
              </label>
              <label>
                Phone or email
                <input name="contact" type="text" autoComplete="tel" required maxLength={120} />
              </label>
              <fieldset className="service-choices">
                <legend>What do you need?</legend>
                {SERVICES.map((service) => (
                  <label key={service} className="service-choice">
                    <input
                      type="checkbox"
                      name="services"
                      value={service}
                      checked={selectedServices.includes(service)}
                      onChange={() => toggleService(service)}
                    />
                    <span>{service}</span>
                  </label>
                ))}
              </fieldset>
              <label>
                Business type (optional)
                <input
                  name="businessType"
                  type="text"
                  maxLength={80}
                  placeholder="Cafe, barbershop, HVAC…"
                />
              </label>
              {showMissedCalls ? (
                <label>
                  Missed calls per month (optional)
                  <input
                    name="monthlyMissedCalls"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={1000}
                  />
                </label>
              ) : null}
              <label>
                Message (optional)
                <textarea name="message" rows={4} maxLength={1000} />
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
