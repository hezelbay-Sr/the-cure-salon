"use client";

import { salon } from "@/data/salon";
import { FadeUp } from "./App";

export default function HomeView({
  onBook,
  onSelectCategory,
}: {
  onBook: () => void;
  onSelectCategory: (categoryId: string) => void;
}) {
  return (
    <>
      <div className="hero">
        <div>
          <FadeUp delay={0}>
            <div className="hero-eye">{salon.contact.area} · {salon.contact.city}</div>
          </FadeUp>
          <FadeUp delay={70}>
            <h1 className="hero-title">
              {salon.hero.titleMain} <em>{salon.hero.titleEm}</em>.
            </h1>
          </FadeUp>
          <FadeUp delay={130}>
            <p className="hero-body">{salon.subTagline}. Book your appointment online in under a minute.</p>
          </FadeUp>
          <FadeUp delay={230}>
            <div className="hero-cta">
              <button className="btn-gold" onClick={onBook}>Book Appointment</button>
              <button
                className="btn-soft"
                onClick={() => document.getElementById("services-sec")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Services
              </button>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={100}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
            <div className="badge-stars">★★★★★</div>
            <div className="badge-text">Loved by clients across {salon.contact.city}</div>
          </div>
        </FadeUp>
      </div>

      <div className="sec" id="services-sec">
        <div className="sec-eye">What We Offer</div>
        <div className="sec-title">Our Services</div>
        <div className="sec-desc">Tap a category to see treatments and book.</div>
        <div className="cat-grid">
          {salon.categories.map((c, i) => (
            <FadeUp key={c.id} delay={i * 45}>
              <div className="cat-card" onClick={() => onSelectCategory(c.id)}>
                <div className="cat-card-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.name} />
                </div>
                <div className="cat-card-body">
                  <div className="cat-name">{c.name}</div>
                  <div className="cat-arrow">Tap to book →</div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      <div className="sec">
        <div className="sec-eye">Meet The Team</div>
        <div className="sec-title">Our Specialists</div>
        <div className="sec-desc">Skilled, dedicated experts ready to take care of you.</div>
        <div className="sty-grid">
          {salon.stylists.map((s, i) => (
            <FadeUp key={s.id} delay={i * 50}>
              <div className="sty-card">
                <div className="sty-av">{s.initials}</div>
                <div className="sty-card-body">
                  <div className="sty-name">{s.name}</div>
                  <div className="sty-role">{s.role}</div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      <div className="sec">
        <div className="sec-eye">Client Stories</div>
        <div className="sec-title">What They Say</div>
        <div className="rev-grid">
          {salon.reviews.map((r, i) => (
            <FadeUp key={r.name} delay={i * 40}>
              <div className="rev-card">
                <div className="rev-stars">★★★★★</div>
                <div className="rev-text">&ldquo;{r.text}&rdquo;</div>
                <div className="rev-name">— {r.name}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      <div className="sec" style={{ borderBottom: "none" }}>
        <div className="sec-eye">Visit Us</div>
        <div className="sec-title">Get In Touch</div>
        <div className="contact-grid">
          <div>
            <div className="contact-item">
              <div className="contact-k">Address</div>
              <div className="contact-v">
                <a href={salon.contact.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {salon.contact.address}
                </a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-k">Hours</div>
              <div className="contact-v">{salon.contact.hours}</div>
            </div>
          </div>
          <div>
            <div className="contact-item">
              <div className="contact-k">Phone / WhatsApp</div>
              <div className="contact-v">
                <a href={`tel:${salon.contact.phone.replace(/\s/g, "")}`}>{salon.contact.phone}</a>
                {" · "}
                <a href={salon.contact.whatsappLink} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-k">Email</div>
              <div className="contact-v">
                <a href={`mailto:${salon.contact.email}`}>{salon.contact.email}</a>
              </div>
            </div>
            <div className="social-row">
              <a href={salon.contact.instagram} target="_blank" rel="noopener noreferrer" className="btn-soft" style={{ fontSize: 10, padding: "8px 16px" }}>
                Instagram
              </a>
              <a href={salon.contact.facebook} target="_blank" rel="noopener noreferrer" className="btn-soft" style={{ fontSize: 10, padding: "8px 16px" }}>
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <div>{salon.name} · {salon.contact.address}</div>
        <div>© {new Date().getFullYear()} {salon.name}</div>
      </div>
    </>
  );
}
