"use client";

import { FormEvent, useMemo, useState } from "react";

type Booking = {
  location: "studio" | "home";
  service: string;
  duration: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
};

const initialBooking: Booking = {
  location: "studio",
  service: "Relax",
  duration: "60 minutes - $90",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  address: "",
  notes: "",
};

export function BookingFlow() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<Booking>(initialBooking);
  const [reviewed, setReviewed] = useState(false);

  const minimumDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split("T")[0];
  }, []);

  function update<K extends keyof Booking>(key: K, value: Booking[K]) {
    setBooking((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  const summary = [
    `${booking.service} - ${booking.duration}`,
    booking.location === "home" ? "Mobile bodywork visit" : "Private studio visit",
    `${booking.date || "Date to confirm"} at ${booking.time || "time to confirm"}`,
    booking.name ? `${booking.name} | ${booking.email} | ${booking.phone}` : "Contact details pending",
    booking.location === "home" && booking.address ? `Address: ${booking.address}` : "",
    booking.notes ? `Notes: ${booking.notes}` : "",
  ].filter(Boolean).join("\n");

  async function copySummary() {
    await navigator.clipboard.writeText(`Rasa Room Bodywork session request\n\n${summary}`);
  }

  return (
    <section className="booking section" id="book">
      <div className="booking-intro reveal">
        <p className="eyebrow">Request an appointment</p>
        <h2>Your session,<br /><em>thoughtfully shaped.</em></h2>
        <p>Tell us what you need and where you would like to receive care. We&apos;ll confirm timing, location, travel details, and any questions before the appointment is finalized.</p>
        <div className="booking-assurance"><span>1</span>Choose your setting</div>
        <div className="booking-assurance"><span>2</span>Shape your session</div>
        <div className="booking-assurance"><span>3</span>Request your time</div>
      </div>

      <div className="booking-panel reveal">
        <div className="step-indicator" aria-label={`Booking step ${step} of 3`}>
          {[1, 2, 3].map((number) => <span key={number} className={number <= step ? "active" : ""}>{number}</span>)}
        </div>

        {reviewed ? (
          <div className="booking-review" aria-live="polite">
            <p className="eyebrow">Your request is ready</p>
            <h3>Review the details.</h3>
            <pre>{summary}</pre>
            <p className="integration-note">This preview keeps your request private. Connect the business&apos;s scheduling link or booking inbox before launch to send requests automatically.</p>
            <div className="booking-buttons">
              <button className="button" type="button" onClick={copySummary}>Copy request</button>
              <button className="button-secondary" type="button" onClick={() => setReviewed(false)}>Edit details</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            {step === 1 && (
              <fieldset>
                <legend>Where would you like to unwind?</legend>
                <p className="form-help">Choose the setting that feels easiest today.</p>
                <label className={`option-card ${booking.location === "studio" ? "selected" : ""}`}>
                  <input type="radio" name="location" checked={booking.location === "studio"} onChange={() => update("location", "studio")} />
                  <span className="option-icon" aria-hidden="true">01</span>
                  <span><strong>Private studio</strong><small>A calm, fully prepared treatment room.</small></span>
                  <b>Included</b>
                </label>
                <label className={`option-card ${booking.location === "home" ? "selected" : ""}`}>
                  <input type="radio" name="location" checked={booking.location === "home"} onChange={() => update("location", "home")} />
                  <span className="option-icon" aria-hidden="true">02</span>
                  <span><strong>Mobile bodywork</strong><small>We bring the table, linens, and essentials to you.</small></span>
                  <b>Travel may apply</b>
                </label>
                <button className="button booking-next" type="button" onClick={() => setStep(2)}>Choose offering <span aria-hidden="true">{"\u2192"}</span></button>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend>What does your body need?</legend>
                <div className="form-grid">
                  <label>Bodywork offering
                    <select value={booking.service} onChange={(e) => update("service", e.target.value)}>
                      <option>Relax</option><option>Recovery</option><option>Pain Management</option><option>Blend</option>
                    </select>
                  </label>
                  <label>Duration
                    <select value={booking.duration} onChange={(e) => update("duration", e.target.value)}>
                      <option>60 minutes - $90</option><option>90 minutes - $120</option><option>120 minutes - $160</option>
                    </select>
                  </label>
                  <label>Preferred date
                    <input type="date" required min={minimumDate} value={booking.date} onChange={(e) => update("date", e.target.value)} />
                  </label>
                  <label>Preferred time
                    <select required value={booking.time} onChange={(e) => update("time", e.target.value)}>
                      <option value="">Choose a window</option><option>Morning | 9am-12pm</option><option>Afternoon | 12pm-4pm</option><option>Evening | 4pm-7pm</option>
                    </select>
                  </label>
                </div>
                <div className="booking-buttons"><button className="button-secondary" type="button" onClick={() => setStep(1)}>Back</button><button className="button" type="button" disabled={!booking.date || !booking.time} onClick={() => setStep(3)}>Your details <span aria-hidden="true">{"\u2192"}</span></button></div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend>How may we reach you?</legend>
                <div className="form-grid">
                  <label>Full name<input required autoComplete="name" value={booking.name} onChange={(e) => update("name", e.target.value)} /></label>
                  <label>Email<input required type="email" autoComplete="email" value={booking.email} onChange={(e) => update("email", e.target.value)} /></label>
                  <label>Phone<input required type="tel" autoComplete="tel" value={booking.phone} onChange={(e) => update("phone", e.target.value)} /></label>
                  {booking.location === "home" && <label>Session address<input required autoComplete="street-address" value={booking.address} onChange={(e) => update("address", e.target.value)} /></label>}
                  <label className="full-width">Anything we should know?<textarea rows={3} placeholder="Focus areas, accessibility needs, parking notes, or simply what you hope to feel after." value={booking.notes} onChange={(e) => update("notes", e.target.value)} /></label>
                </div>
                <label className="consent"><input type="checkbox" required /> I understand this is a request and my appointment is confirmed only after I hear from Rasa Room Bodywork.</label>
                <div className="booking-buttons"><button className="button-secondary" type="button" onClick={() => setStep(2)}>Back</button><button className="button" type="submit">Review request <span aria-hidden="true">{"\u2197"}</span></button></div>
              </fieldset>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
