export default function ProductTemplateThree({ content = {} }) {
  const {
    brand = {},
    hero = {},
    about = {},
    whyUs = {},
    services = [],
    products = [],
    process = [],
    footer = {},
  } = content;

  const bullets = Array.isArray(whyUs.bullets) ? whyUs.bullets : [];
  const processList = Array.isArray(process) ? process : [];
  const serviceList = Array.isArray(services) ? services : [];

  function productLabel(p) {
    if (typeof p === "string") return p;
    return p?.title ?? p?.name ?? "Item";
  }
  function productDescription(p) {
    if (typeof p === "string") return null;
    return p?.description ?? null;
  }
  function productPrice(p) {
    if (typeof p === "string") return null;
    return p?.price ?? null;
  }

  const productList = Array.isArray(products) ? products : [];

  return (
    <div className="preview">
      <header className="template-header">
        <div className="template-header-brand">
          <div className="template-logo-placeholder" aria-hidden />
          <span className="template-header-brand-name">{brand.name}</span>
        </div>
        <nav className="template-header-nav">
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="template-section">
        <h2>{about.title}</h2>
        <p>{about.body}</p>
      </section>

      <section className="template-section">
        <h2>{whyUs.title}</h2>
        {whyUs.body && <p>{whyUs.body}</p>}
        <ul className="template-bullets">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </section>

      <section className="template-section">
        <h2>Our Products</h2>
        <div className="product-grid">
          {productList.map((p, i) => (
            <div key={i} className="product-card">
              <strong>{productLabel(p)}</strong>
              {productDescription(p) && <p>{productDescription(p)}</p>}
              {productPrice(p) && <span>{productPrice(p)}</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="template-hero">
        <h1>{hero.headline}</h1>
        <p className="template-hero-subtext">{hero.subtext}</p>
        <button type="button" className="button primary">
          {hero.cta}
        </button>
      </section>

      <section className="template-section">
        <h2>How It Works</h2>
        <ol className="template-process">
          {processList.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="template-section">
        <h2>What We Offer</h2>
        <ul className="template-service-list">
          {serviceList.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      <footer className="template-footer">
        <p className="template-footer-brand">{brand.name}</p>
        <div className="template-footer-contact">
          <span>{footer.phone}</span>
          <span>{footer.email}</span>
          <span>{footer.address}</span>
        </div>
      </footer>
    </div>
  );
}
