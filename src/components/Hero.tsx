import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-simple">
        <p className="eyebrow">Marshall &amp; Longview, TX</p>
        <h1>Websites and follow-up that help local shops get more calls.</h1>
        <p className="lede">Clear prices. A free preview. No tech talk.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            Get a Free Quote
          </a>
          <a className="btn btn-secondary" href={PHONE_TEL}>
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
