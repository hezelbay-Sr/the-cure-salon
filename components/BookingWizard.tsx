"use client";

import { useEffect, useRef, useState } from "react";
import { salon } from "@/data/salon";
import { FadeUp, Sparks } from "./App";

interface Selection {
  cat: string | null;
  service: string | null;
  stylist: string | null;
  day: number | null;
  time: string | null;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  notes: string;
}

interface DayOption {
  weekday: string;
  dateNum: number;
  month: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function getUpcomingDays(count: number): DayOption[] {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return { weekday: WEEKDAYS[d.getDay()], dateNum: d.getDate(), month: MONTHS[d.getMonth()] };
  });
}

const NO_PREFERENCE = { id: "any", name: "No Preference", role: "First available specialist", initials: "★" };

export default function BookingWizard({
  initialCategory,
  onHome,
}: {
  initialCategory: string | null;
  onHome: () => void;
}) {
  const [step, setStep] = useState(initialCategory ? 1 : 0);
  const [sel, setSel] = useState<Selection>({ cat: initialCategory, service: null, stylist: null, day: null, time: null });
  const [form, setForm] = useState<FormData>({ name: "", phone: "", email: "", notes: "" });
  const [booked, setBooked] = useState(false);
  const [days, setDays] = useState<DayOption[]>([]);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDays(getUpcomingDays(7));
  }, []);

  const advance = (s: number) =>
    setTimeout(() => {
      setStep(s);
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);

  const cat = salon.categories.find((c) => c.id === sel.cat);
  const svc = sel.cat ? salon.services[sel.cat]?.find((s) => s.id === sel.service) : null;
  const availStylists = [NO_PREFERENCE, ...salon.stylists];
  const stylist = availStylists.find((s) => s.id === sel.stylist);

  if (booked) {
    return (
      <div className="suc-wrap">
        <Sparks />
        <div className="suc-icon">✓</div>
        <h2 className="suc-title">You&apos;re Booked!</h2>
        <p className="suc-sub">
          Your appointment at <strong style={{ color: salon.colors.primary }}>{salon.name}</strong> is confirmed. We&apos;ll
          send a reminder to <strong style={{ color: salon.colors.primary }}>{form.phone}</strong> before your visit.
        </p>
        <div className="suc-ref">Ref · ELY-{String(Math.floor(Math.random() * 9000) + 1000)}</div>
        <button className="btn-gold" onClick={onHome}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="bk-wrap" ref={topRef}>
      <div className="step-bar">
        {salon.steps.map((s, i) => (
          <div key={i} className="step-item" style={{ flex: i < salon.steps.length - 1 ? 1 : 0 }}>
            <div className={`step-circ ${i < step ? "done" : i === step ? "active" : ""}`}>{i < step ? "✓" : i + 1}</div>
            <div className={`step-txt ${i === step ? "active" : ""}`}>{s}</div>
            {i < salon.steps.length - 1 && <div className={`step-ln ${i < step ? "done" : ""}`} />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <FadeUp>
          <div className="sec-eye">Step 1</div>
          <div className="sec-title">Choose a Category</div>
          <div className="sec-desc">What are you here for today?</div>
          <div className="cat-grid">
            {salon.categories.map((c, i) => (
              <FadeUp key={c.id} delay={i * 45}>
                <div
                  className={`cat-card ${sel.cat === c.id ? "sel" : ""}`}
                  onClick={() => {
                    setSel((p) => ({ ...p, cat: c.id, service: null }));
                    advance(1);
                  }}
                >
                  <div className="cat-card-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt={c.name} />
                  </div>
                  <div className="cat-card-body">
                    <div className="cat-name">{c.name}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </FadeUp>
      )}

      {step === 1 && (
        <FadeUp>
          <div className="sec-eye">Step 2 · {cat?.name}</div>
          <div className="sec-title">Select Your Service</div>
          <div className="sec-desc">Prices shown upfront.</div>
          <div className="srv-grid">
            {(salon.services[sel.cat ?? ""] || []).map((s, i) => (
              <FadeUp key={s.id} delay={i * 25}>
                <div
                  className={`srv-card ${sel.service === s.id ? "sel" : ""}`}
                  onClick={() => {
                    setSel((p) => ({ ...p, service: s.id }));
                    advance(2);
                  }}
                >
                  <div>
                    <div className="srv-name">{s.name}</div>
                    <div className="srv-dur">{s.duration}</div>
                  </div>
                  <div className="srv-price">AED {s.price}</div>
                </div>
              </FadeUp>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <button className="btn-soft" onClick={() => setStep(0)}>← Change Category</button>
          </div>
        </FadeUp>
      )}

      {step === 2 && (
        <FadeUp>
          <div className="sec-eye">Step 3</div>
          <div className="sec-title">Choose Your Stylist</div>
          <div className="sec-desc">Pick a favourite — or let us assign the best available.</div>
          <div className="sty-grid">
            {availStylists.map((s, i) => (
              <FadeUp key={s.id} delay={i * 40}>
                <div
                  className={`sty-card ${s.id === "any" ? "any" : ""} ${sel.stylist === s.id ? "sel" : ""}`}
                  onClick={() => {
                    setSel((p) => ({ ...p, stylist: s.id }));
                    advance(3);
                  }}
                >
                  <div className="sty-av">{s.initials}</div>
                  <div className="sty-card-body">
                    <div className="sty-name">{s.name}</div>
                    <div className="sty-role">{s.role}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </FadeUp>
      )}

      {step === 3 && (
        <FadeUp>
          <div className="sec-eye">Step 4</div>
          <div className="sec-title">Pick a Date & Time</div>
          <div className="cal-days">
            {days.map((d, i) => (
              <div key={i} className={`cal-day ${sel.day === i ? "sel" : ""}`} onClick={() => setSel((p) => ({ ...p, day: i, time: null }))}>
                <div className="cal-dn">{d.weekday}</div>
                <div className="cal-dd">{d.dateNum}</div>
              </div>
            ))}
          </div>
          {sel.day !== null && (
            <FadeUp>
              <div className="times-eye">Available Times</div>
              <div className="times-grid">
                {salon.times.map((t, i) => (
                  <div
                    key={i}
                    className={`t-btn ${sel.time === t ? "sel" : ""}`}
                    onClick={() => {
                      setSel((p) => ({ ...p, time: t }));
                      advance(4);
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </FadeUp>
          )}
        </FadeUp>
      )}

      {step === 4 && (
        <FadeUp>
          <div className="sec-eye">Step 5</div>
          <div className="sec-title">Your Details</div>
          <div className="sec-desc">So we can confirm your appointment.</div>
          <div className="form-grid">
            <div className="f-group">
              <label className="f-label">Full Name *</label>
              <input className="f-input" placeholder="Your name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="f-group">
              <label className="f-label">Phone *</label>
              <input className="f-input" placeholder="+971 5X XXX XXXX" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
            </div>
            <div className="f-group full">
              <label className="f-label">Email (optional)</label>
              <input className="f-input" placeholder="your@email.com" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="f-group full">
              <label className="f-label">Special Requests</label>
              <input className="f-input" placeholder="Any notes for your specialist..." value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
            </div>
          </div>
        </FadeUp>
      )}

      {step === 5 && (
        <FadeUp>
          <div className="sec-eye">Step 6</div>
          <div className="sec-title">Review & Confirm</div>
          <div className="sec-desc">One last look before we lock it in.</div>
          <div className="sum-box">
            <div className="sum-preview">
              <div className="sum-icon">
                {cat && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cat.image} alt={cat.name} />
                )}
              </div>
              <div>
                <div className="sum-svc-name">{svc?.name}</div>
                <div className="sum-svc-meta">{cat?.name} · {svc?.duration}</div>
              </div>
            </div>
            <div className="sum-row"><span className="sum-k">Specialist</span><span className="sum-v">{stylist?.name}</span></div>
            <div className="sum-row">
              <span className="sum-k">Date</span>
              <span className="sum-v">{sel.day !== null ? `${days[sel.day]?.weekday}, ${days[sel.day]?.dateNum} ${days[sel.day]?.month}` : "—"}</span>
            </div>
            <div className="sum-row"><span className="sum-k">Time</span><span className="sum-v">{sel.time}</span></div>
            <div className="sum-row"><span className="sum-k">Name</span><span className="sum-v">{form.name}</span></div>
            <div className="sum-row"><span className="sum-k">Phone</span><span className="sum-v">{form.phone}</span></div>
            {form.notes && <div className="sum-row"><span className="sum-k">Notes</span><span className="sum-v">{form.notes}</span></div>}
            <div className="sum-total"><span className="sum-tl">Total</span><span className="sum-tv">AED {svc?.price}</span></div>
          </div>
        </FadeUp>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36 }}>
        <button className="btn-soft" onClick={() => (step > 0 ? setStep((s) => s - 1) : onHome())}>
          ← {step > 0 ? "Back" : "Home"}
        </button>
        {step === 4 && (
          <button className="btn-gold" disabled={!form.name || !form.phone} onClick={() => advance(5)}>
            Review →
          </button>
        )}
        {step === 5 && (
          <button className="btn-gold" onClick={() => setBooked(true)}>
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}
