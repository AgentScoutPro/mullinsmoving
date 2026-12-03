import { useState, type FormEvent } from "react";
import { contactPage, nap } from "./content";

const moveTypes = ["House", "Apartment or condo", "Office or business", "Long-distance", "Senior or downsizing", "Something else"];

/** On-page quote request. Posts to /api/quote; if that fails, sends people to the phone and the quote page. */
export function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "");
      setState("sent");
    } catch (err) {
      setMessage((err as Error).message);
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="quote-card quote-done" role="status">
        <h3>Thank you. Your quote request is in.</h3>
        <p>We'll reach out shortly. If your move is soon, call us at <a href={nap.phoneLink}>{nap.phoneLabel}</a>, we're open 24/7.</p>
      </div>
    );
  }

  return (
    <form className="quote-card" onSubmit={submit} aria-describedby="quote-note">
      <div className="quote-grid">
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label className="span-2">Email<input name="email" type="email" autoComplete="email" /></label>
        <label>Moving from (city or ZIP)<input name="from" required /></label>
        <label>Moving to (city or ZIP)<input name="to" required /></label>
        <label>Move date<input name="date" type="date" /></label>
        <label>Type of move
          <select name="moveType" defaultValue="House">{moveTypes.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="span-2"><span>Anything we should know? <span className="optional">(stairs, piano, storage…)</span></span>
          <textarea name="details" rows={3} />
        </label>
        <label className="hp" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="btn btn-gold quote-submit" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Get My Free Quote"}
      </button>
      {state === "error" ? (
        <p className="quote-note quote-error" role="alert">
          {message || "We couldn't send that online."} Please call <a href={nap.phoneLink}>{nap.phoneLabel}</a> or use our <a href={contactPage}>quote page</a>.
        </p>
      ) : (
        <p className="quote-note" id="quote-note">No obligation. We'll reply with a clear, upfront quote.</p>
      )}
    </form>
  );
}
