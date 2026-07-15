import Image from "next/image";
import { BookingFlow } from "./booking-flow";
import { RevealMotion } from "./reveal-motion";

const services = [
  {
    number: "01",
    name: "Stillwater Massage",
    description:
      "A slow, intuitive full-body massage for nervous-system ease, deeper rest, and a gentler return to yourself.",
    duration: "60 / 90 min",
    price: "from $120",
    tone: "sage",
  },
  {
    number: "02",
    name: "Deep Release",
    description:
      "Focused therapeutic work for persistent tension, restricted movement, and bodies asking for meaningful relief.",
    duration: "60 / 90 min",
    price: "from $145",
    tone: "clay",
  },
  {
    number: "03",
    name: "Warm Stone Massage",
    description:
      "Grounding warmth, flowing pressure, and quiet aromatics come together in a deeply restorative massage.",
    duration: "90 min",
    price: "$190",
    tone: "sand",
  },
];

const notes = [
  ["Studio calm", "Visit a quiet private home studio prepared for unhurried care."],
  ["Comfort, delivered", "Choose an in-home session and your therapist brings the table, linens, and essentials."],
  ["Care that listens", "Every visit begins with a thoughtful check-in and is shaped around what your body needs."],
];

export default function Home() {
  return (
    <main>
      <RevealMotion />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Touch of Grace home">
          <span className="brand-mark">TG</span>
          <span>
            Touch of Grace
            <small>Therapeutic massage</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services">Treatments</a>
          <a href="#your-place-or-ours">How it works</a>
          <a href="#about">Our approach</a>
        </nav>
        <a className="button button-small" href="#book">
          Book your massage <span aria-hidden="true">{"\u2197"}</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Therapeutic massage &middot; considered care</p>
          <h1>
            Return to <em>yourself.</em>
          </h1>
          <p className="hero-intro">
            Restorative massage in a peaceful private studio&mdash;or brought to the
            comfort of your home.
          </p>
          <div className="hero-actions">
            <a className="button" href="#book">
              Find your time <span aria-hidden="true">{"\u2197"}</span>
            </a>
            <a className="text-link" href="#services">
              Explore treatments <span aria-hidden="true">{"\u2193"}</span>
            </a>
          </div>
          <p className="trust-line">
            <span aria-hidden="true">&#10022;</span> Licensed care &middot; Thoughtful intake &middot; Unhurried sessions
          </p>
        </div>
        <div className="hero-visual" aria-label="Therapeutic massage session">
          <div className="hero-arch">
            <Image
              src="/hero-hands-zen.webp"
              alt="Woman massage therapist's hands providing a shoulder massage"
              fill
              priority
              sizes="(max-width: 800px) 92vw, 48vw"
            />
          </div>
          <div className="botanical-line" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="hero-seal">
            <span>Care that</span>
            meets you
            <em>where you are</em>
          </p>
          <p className="image-credit">Concept imagery: Touch of Grace</p>
        </div>
      </section>

      <section className="location-band" aria-label="Service locations">
        <p>Choose your setting</p>
        <div className="location-choice">
          <span className="location-number">01</span>
          <div>
            <strong>Private home studio</strong>
            <small>A quiet, prepared space</small>
          </div>
        </div>
        <div className="location-choice">
          <span className="location-number">02</span>
          <div>
            <strong>In your home</strong>
            <small>Table, linens & care arrive with us</small>
          </div>
        </div>
        <a href="#book">Check availability <span aria-hidden="true">{"\u2192"}</span></a>
      </section>

      <section className="services section" id="services">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">The treatment menu</p>
            <h2>Three ways to feel <em>more at home</em> in your body.</h2>
          </div>
          <p>
            Every session is responsive rather than routine. Pressure, pace,
            and focus are tailored in the moment&mdash;never rushed, never one-size-fits-all.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className={`service-card ${service.tone} reveal`} key={service.name}>
              <div className="service-topline">
                <span>{service.number}</span>
                <span>{service.duration}</span>
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="service-footer">
                <strong>{service.price}</strong>
                <a href="#book" aria-label={`Book ${service.name}`}>
                  <span aria-hidden="true">{"\u2197"}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="pricing-note">In-home visits may include a modest travel fee based on distance. Your total is always confirmed before the appointment.</p>
      </section>

      <section className="two-places section" id="your-place-or-ours">
        <div className="place-photo reveal">
          <Image
            src="/in-home-hands-zen.webp"
            alt="Woman massage therapist's hands providing a calming forearm massage"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <p className="photo-label">Professional care, wherever you exhale best.</p>
        </div>
        <div className="place-copy reveal">
          <p className="eyebrow">Your place or ours</p>
          <h2>Comfort comes <em>to you.</em></h2>
          <p className="large-copy">
            At-home massage should feel just as considered as a studio visit.
            We bring a professional table, fresh linens, and the small details
            that turn your room into a place to let go.
          </p>
          <div className="place-points">
            <div><span>01</span><p><strong>Choose a clear space</strong>Roughly 6 x 8 feet is ideal for the table and easy movement.</p></div>
            <div><span>02</span><p><strong>We bring the essentials</strong>Table, linens, bolster, music, and professional massage products.</p></div>
            <div><span>03</span><p><strong>You keep the calm</strong>No drive home. No rushing. Just water, rest, and your own quiet.</p></div>
          </div>
          <a className="text-link dark" href="#book">Plan an in-home session <span aria-hidden="true">{"\u2192"}</span></a>
        </div>
      </section>

      <section className="approach section" id="about">
        <div className="approach-intro reveal">
          <p className="eyebrow">A softer standard of care</p>
          <h2>Skilled hands.<br /><em>Present attention.</em></h2>
        </div>
        <div className="approach-notes">
          {notes.map(([title, copy], index) => (
            <article key={title} className="approach-note reveal">
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="detail-photo reveal">
          <Image
            src="/detail-stone-zen.webp"
            alt="Woman massage therapist's hands applying a warm stone over linen"
            fill
            sizes="(max-width: 900px) 100vw, 36vw"
          />
        </div>
      </section>

      <BookingFlow />

      <section className="closing-quote section reveal">
        <p className="eyebrow">A note from Touch of Grace</p>
        <blockquote>&ldquo;Your body does not need to earn rest. It only needs a place safe enough to receive it.&rdquo;</blockquote>
        <a className="button button-light" href="#book">Book your massage <span aria-hidden="true">{"\u2197"}</span></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">TG</span>
          <span>Touch of Grace<small>Therapeutic massage</small></span>
        </a>
        <div><strong>Explore</strong><a href="#services">Treatments</a><a href="#your-place-or-ours">In-home visits</a><a href="#about">Our approach</a></div>
        <div><strong>Visit</strong><span>Private home studio</span><span>Mobile appointments available</span><span>By appointment only</span></div>
        <div><strong>Begin</strong><a href="#book">Request a booking</a><span>Gift certificates coming soon</span></div>
        <p className="footer-bottom">&copy; {new Date().getFullYear()} Touch of Grace &middot; All care, no hurry.</p>
      </footer>
    </main>
  );
}
