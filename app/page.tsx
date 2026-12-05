export default function Page() {
  return (
    <main className="launch-page">
      <div className="ambient ambient-top" aria-hidden="true" />
      <div className="ambient ambient-bottom" aria-hidden="true" />
      <div className="ambient ambient-center" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="page-shell">
        <header className="brand-header enter enter-one">
          <div className="logo-frame">
            <img
              className="brand-logo"
              src="/yuaan-logo.png"
              alt="Yuaan International Company"
            />
          </div>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="status-pill enter enter-two">
            <span className="status-dot" aria-hidden="true" />
            <span>WE&apos;RE GETTING READY</span>
          </div>

          <h1 id="hero-title" className="hero-title enter enter-three">
            Something New
            <span>Is Coming.</span>
          </h1>

          <p className="hero-description enter enter-four">
            We&apos;re preparing something exciting. Yuaan International Company is
            getting ready to introduce its next chapter. Stay connected.
          </p>

          <div className="hero-rule enter enter-four" aria-hidden="true">
            <span />
          </div>
        </section>

        <section className="contact enter enter-five" aria-labelledby="contact-title">
          <div className="contact-copy">
            <p className="eyebrow">A NEW CHAPTER, SOON</p>
            <h2 id="contact-title">Let&apos;s Connect</h2>
            <p>For business enquiries and collaborations, reach out to us.</p>
          </div>
          <a className="email-link" href="mailto:sales@yuaan.net">
            <span>sales@yuaan.net</span>
            <span className="email-arrow" aria-hidden="true">↗</span>
          </a>
        </section>

        <footer className="site-footer">
          <span>© 2026 Yuaan International Company. All rights reserved.</span>
        </footer>
      </div>
    </main>
  )
}
