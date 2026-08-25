import Image from "next/image";
import { BookingFlow } from "./booking-flow";
import { RevealMotion } from "./reveal-motion";

const services = [
  {
    number: "01",
    name: "Relax",
    description:
      "A full-body Swedish-style session with flowing pressure to settle the nervous system and invite deep rest.",
    bestFor: "Rest & nervous-system ease",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "sage",
  },
  {
    number: "02",
    name: "Recovery",
    description:
      "Sports-style bodywork with integrated stretching to support mobility, training, and post-activity recovery.",
    bestFor: "Mobility & active recovery",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "sand",
  },
  {
    number: "03",
    name: "Pain Management",
    description:
      "Focused work for problem areas, recurring tension, and the movement patterns that may be contributing to pain.",
    bestFor: "Targeted relief & support",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "clay",
  },
  {
    number: "04",
    name: "Blend",
    description:
      "A responsive session that blends techniques, pressure, pace, and focus around what your body needs that day.",
    bestFor: "Whole-person, tailored care",
    duration: "60 / 90 / 120 min",
    price: "from $90",
    tone: "linen",
  },
];

const notes = [
  ["Listen first", "Every session begins with a thoughtful conversation about what you feel and what you need."],
  ["Work with intention", "Pressure, pace, and technique are selected purposefully rather than applied by routine."],
  ["Make room for rest", "A calm setting and unhurried transitions help the benefits of bodywork continue after the table."],
  ["Care that adapts", "Your session can change as your body responds, with comfort and consent guiding the work."],
];

const pricing = [
  ["60", "$90", "Focused reset"],
  ["90", "$120", "Most requested"],
  ["120", "$160", "Extended care"],
];

export default function Home() {
  return (
    <main>
      <RevealMotion />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Rasa Room Bodywork home">
          <span className="brand-mark">RR</span>
          <span>
            Rasa Room
            <small>Bodywork &middot; Studio + Mobile</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services">Offerings</a>
          <a href="#experience">Experience</a>
          <a href="#approach">Approach</a>
        </nav>
        <a className="button button-small" href="#book">
          Request a session <span aria-hidden="true">{"\u2197"}</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Personalized bodywork &middot; studio + mobile</p>
          <h1>
            Come home to <em>your body.</em>
          </h1>
          <p className="hero-intro">
            Thoughtful, responsive bodywork shaped around how you feel, how you move,
            and what would help you leave with more ease.
          </p>
          <div className="hero-actions">
            <a className="button" href="#book">
              Request a session <span aria-hidden="true">{"\u2197"}</span>
            </a>
            <a className="text-link" href="#services">
              View offerings <span aria-hidden="true">{"\u2193"}</span>
            </a>
          </div>
          <p className="trust-line">
            <span aria-hidden="true">&#10022;</span> Thoughtful intake &middot; Tailored pressure &middot; Unhurried care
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
            <span>Bodywork with</span>
            presence
            <em>room to breathe</em>
          </p>
          <p className="image-credit">Rasa Room Bodywork</p>
        </div>
      </section>

      <section className="location-band" aria-label="Service locations">
        <p>Choose your setting</p>
        <div className="location-choice">
          <span className="location-number">01</span>
          <div>
            <strong>Private studio</strong>
            <small>A calm, prepared treatment room</small>
          </div>
        </div>
        <div className="location-choice">
          <span className="location-number">02</span>
          <div>
            <strong>Mobile bodywork</strong>
            <small>Table, linens, and care come to you</small>
          </div>
        </div>
        <a href="#book">Check availability <span aria-hidden="true">{"\u2192"}</span></a>
      </section>

      <section className="services section" id="services">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Bodywork offerings</p>
            <h2>Choose a direction.<br /><em>We tailor the session.</em></h2>
          </div>
          <p>
            Begin with the outcome you want. From there, each session is adapted
            to your body, preferences, and comfort in real time.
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
              <p className="service-benefit"><span>Best for</span>{service.bestFor}</p>
              <div className="service-footer">
                <strong>{service.price}</strong>
                <a href="#book" aria-label={`Book ${service.name}`}>
                  <span aria-hidden="true">{"\u2197"}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="pricing-rail reveal" aria-label="Session pricing">
          <div className="pricing-intro"><span>Simple pricing</span><strong>Choose your time</strong></div>
          {pricing.map(([minutes, price, note]) => (
            <div className="price-option" key={minutes}>
              <span>{minutes}<small>minutes</small></span>
              <strong>{price}</strong>
              <small>{note}</small>
            </div>
          ))}
        </div>
        <p className="pricing-note">Mobile visits may include a travel fee based on distance. Your complete total is confirmed before the appointment.</p>
      </section>

      <section className="two-places section" id="experience">
        <div className="place-photo reveal">
          <Image
            src="/in-home-hands-zen.webp"
            alt="Woman massage therapist's hands providing a calming forearm massage"
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <p className="photo-label">The same considered care, in either setting.</p>
        </div>
        <div className="place-copy reveal">
          <p className="eyebrow">Studio calm or comfort at home</p>
          <h2>Your session,<br /><em>your setting.</em></h2>
          <p className="large-copy">
            Visit the private Rasa Room studio or receive the same professional
            standard of bodywork in your own home. Either way, your session starts
            with listening and ends without a rush.
          </p>
          <div className="place-points">
            <div><span>01</span><p><strong>Start with a check-in</strong>We talk through goals, pressure, focus areas, and anything your body is navigating.</p></div>
            <div><span>02</span><p><strong>Settle into tailored care</strong>Your therapist adjusts technique and pace as the session unfolds.</p></div>
            <div><span>03</span><p><strong>Leave with a clear next step</strong>Take your time, hydrate, and receive simple aftercare guidance when useful.</p></div>
          </div>
          <a className="text-link dark" href="#book">Plan an in-home session <span aria-hidden="true">{"\u2192"}</span></a>
        </div>
      </section>

      <section className="approach section" id="approach">
        <div className="approach-intro reveal">
          <p className="eyebrow">The Rasa Room approach</p>
          <h2>Body-led care.<br /><em>Clear intention.</em></h2>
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
        <p className="eyebrow">Rasa Room Bodywork</p>
        <blockquote>&ldquo;Skilled touch can create the quiet your body needs to soften, reset, and move with greater ease.&rdquo;</blockquote>
        <a className="button button-light" href="#book">Request a session <span aria-hidden="true">{"\u2197"}</span></a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">RR</span>
          <span>Rasa Room<small>Bodywork &middot; Studio + Mobile</small></span>
        </a>
        <div><strong>Explore</strong><a href="#services">Offerings</a><a href="#experience">Studio + mobile</a><a href="#approach">Our approach</a></div>
        <div><strong>Visit</strong><span>Private home studio</span><span>Mobile appointments available</span><span>By appointment only</span></div>
        <div><strong>Begin</strong><a href="#book">Request a booking</a><span>Gift certificates coming soon</span></div>
        <p className="footer-bottom">&copy; {new Date().getFullYear()} Rasa Room Bodywork &middot; Thoughtful care, wherever you exhale best.</p>
      </footer>
    </main>
  );
}
