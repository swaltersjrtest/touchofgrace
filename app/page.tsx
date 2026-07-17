import Image from "next/image";
import { BookingFlow } from "./booking-flow";
import { RevealMotion } from "./reveal-motion";

const services = [
  {
    number: "01",
    name: "Relax",
    description:
      "A full-body wind down in the flowing Swedish style, created to soften tension and invite deep rest.",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "sage",
  },
  {
    number: "02",
    name: "Recovery",
    description:
      "Sports-style, full-body massage with integrated stretching to support movement, resilience, and recovery.",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "sand",
  },
  {
    number: "03",
    name: "Pain Management",
    description:
      "Focused bodywork that attends to problem areas, recurring tension, and the patterns surrounding your pain.",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "clay",
  },
  {
    number: "04",
    name: "Blend",
    description:
      "Deep listening to what your body needs, blending styles, pressure, pace, and focus into one responsive session.",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "linen",
  },
];

const notes = [
  ["Your power to heal", "Your body carries innate wisdom and its own plan for healing."],
  ["Quiet restoration", "Our bodies are meant to quietly restore homeostasis when given space, safety, and support."],
  ["Innate light and joy", "You are love and light. You are inseparable from the living universe around you."],
  ["God in every person", "Each session begins with reverence, unconditional acceptance, and recognition of God in all."],
];

export default function Home() {
  return (
    <main>
      <RevealMotion />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Embodied Grace Massage home">
          <span className="brand-mark">EG</span>
          <span>
            Embodied Grace
            <small>Massage &middot; The Remembering Room</small>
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
          <p className="eyebrow">Embodied care &middot; deep listening</p>
          <h1>
            Remember your <em>wholeness.</em>
          </h1>
          <p className="hero-intro">
            Offerings of deep listening, unconditional love, acceptance, and grace&mdash;
            rooted in the recognition of God in all.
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
            <span aria-hidden="true">&#10022;</span> Beauty &middot; Bliss &middot; Ease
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
            <span>Remembering</span>
            love &amp; light
            <em>already within</em>
          </p>
          <p className="image-credit">Concept imagery: Embodied Grace</p>
        </div>
      </section>

      <section className="location-band" aria-label="Service locations">
        <p>Choose your setting</p>
        <div className="location-choice">
          <span className="location-number">01</span>
          <div>
            <strong>The Remembering Room</strong>
            <small>A quiet private home studio</small>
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
            <p className="eyebrow">Massage offerings</p>
            <h2>Four ways to meet your body <em>with grace.</em></h2>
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
        <p className="pricing-note"><strong>Session pricing:</strong> 60 minutes &mdash; $90 &middot; 90 minutes &mdash; $120 &middot; 120 minutes &mdash; $160. In-home visits may include a travel fee based on distance.</p>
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
          <p className="eyebrow">The Remembering Room or your home</p>
          <h2>Grace meets <em>you.</em></h2>
          <p className="large-copy">
            Visit The Remembering Room, a peaceful private home studio, or receive
            the same attentive care in your own space. Every detail is offered as
            an invitation to soften, listen, and remember.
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
          <p className="eyebrow">Remembering</p>
          <h2>Your body knows.<br /><em>Your light remains.</em></h2>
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
        <p className="eyebrow">A note from Embodied Grace</p>
        <blockquote>&ldquo;Your body carries its own plan to heal. Sometimes it only needs loving presence and room to remember.&rdquo;</blockquote>
        <a className="button button-light" href="#book">Book your massage <span aria-hidden="true">{"\u2197"}</span></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">EG</span>
          <span>Embodied Grace<small>Massage &middot; The Remembering Room</small></span>
        </a>
        <div><strong>Explore</strong><a href="#services">Treatments</a><a href="#your-place-or-ours">In-home visits</a><a href="#about">Our approach</a></div>
        <div><strong>Visit</strong><span>The Remembering Room</span><span>Mobile appointments available</span><span>By appointment only</span></div>
        <div><strong>Begin</strong><a href="#book">Request a booking</a><span>Gift certificates coming soon</span></div>
        <p className="footer-bottom">&copy; {new Date().getFullYear()} Embodied Grace Massage &middot; Beauty, bliss, and ease.</p>
      </footer>
    </main>
  );
}
