import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo">
            <span className="logo-mark" aria-hidden="true">
              A
            </span>
            AshtonInc
          </p>
          <p>Simple websites and follow-up for local businesses in Marshall and Longview.</p>
          <p>
            <a className="footer-phone" href={PHONE_TEL}>
              Call {PHONE_DISPLAY}
            </a>
          </p>
        </div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#prices">Prices</a>
          <a href="#samples">Samples</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
