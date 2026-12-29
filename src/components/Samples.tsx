const SAMPLES = [
  {
    name: "Honey Hole Cafe",
    href: "/demos/honey-hole-cafe",
    detail: "Cafe website sample",
  },
  {
    name: "Flanagan's Barbershop",
    href: "/demos/flanagans-barbershop",
    detail: "Barbershop website sample",
  },
  {
    name: "Laura's Marshall Barber Shop",
    href: "/demos/lauras-marshall-barber-shop",
    detail: "Barber shop website sample",
  },
];

export function Samples() {
  return (
    <section className="section section-alt" id="samples">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Samples</p>
          <h2>See a sample site</h2>
          <p className="lede">These are preview sites for local Marshall businesses.</p>
        </div>
        <div className="sample-grid">
          {SAMPLES.map((sample) => (
            <a key={sample.href} className="sample-card" href={sample.href}>
              <h3>{sample.name}</h3>
              <p>{sample.detail}</p>
              <span>Open sample</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
