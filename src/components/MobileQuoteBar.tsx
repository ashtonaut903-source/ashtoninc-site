import { PHONE_TEL } from "@/lib/phone";

export function MobileQuoteBar() {
  return (
    <div className="mobile-quote-bar">
      <a className="btn btn-secondary" href={PHONE_TEL}>
        Call
      </a>
      <a className="btn btn-primary" href="#contact">
        Get a Free Quote
      </a>
    </div>
  );
}
