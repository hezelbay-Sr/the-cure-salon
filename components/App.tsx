"use client";

import { useState } from "react";
import { salon } from "@/data/salon";
import HomeView from "./HomeView";
import BookingWizard from "./BookingWizard";

export const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap');
  :root{--ease:cubic-bezier(.4,0,.2,1);--ease-spring:cubic-bezier(.22,.68,0,1.2);}
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:${salon.colors.bg};color:${salon.colors.text};font-family:'Jost',system-ui,sans-serif;-webkit-font-smoothing:antialiased;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
  @keyframes meshShift{0%,100%{background-position:0% 50%;}33%{background-position:100% 50%;}66%{background-position:50% 100%;}}
  @keyframes glowDrift{0%,100%{opacity:.55;transform:translate(0,0) scale(1);}50%{opacity:.85;transform:translate(5%,4%) scale(1.15);}}
  @keyframes glowDrift2{0%,100%{opacity:.4;transform:translate(0,0) scale(1);}50%{opacity:.7;transform:translate(-6%,3%) scale(1.1);}}
  @keyframes fall{0%{transform:translateY(-20px) rotate(0);opacity:1;}100%{transform:translateY(110vh) rotate(540deg);opacity:0;}}
  @keyframes pop{0%{transform:scale(0);opacity:0;}65%{transform:scale(1.2);}100%{transform:scale(1);opacity:1;}}
  @keyframes grainShift{0%,100%{transform:translate(0,0);}50%{transform:translate(-2%,2%);}}

  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;background:linear-gradient(125deg,${salon.colors.charcoal} 0%,${salon.colors.plum} 36%,${salon.colors.emerald} 66%,${salon.colors.charcoal} 100%);background-size:320% 320%;animation:meshShift 30s ease-in-out infinite;}
  .glow{position:absolute;border-radius:50%;filter:blur(110px);}
  .g1{width:55vw;height:55vw;top:-20%;left:-14%;background:radial-gradient(circle,${salon.colors.goldGlow}55,transparent 70%);animation:glowDrift 19s ease-in-out infinite;}
  .g2{width:45vw;height:45vw;bottom:-18%;right:-12%;background:radial-gradient(circle,${salon.colors.emerald}70,transparent 70%);animation:glowDrift2 23s ease-in-out infinite 2s;}
  .g3{width:40vw;height:40vw;top:30%;right:-12%;background:radial-gradient(circle,${salon.colors.plum}75,transparent 70%);animation:glowDrift 26s ease-in-out infinite 4s;}
  .g4{width:30vw;height:30vw;bottom:8%;left:10%;background:radial-gradient(circle,${salon.colors.goldGlow}40,transparent 70%);animation:glowDrift2 21s ease-in-out infinite 1s;}
  .grain{position:absolute;inset:-10%;opacity:.05;mix-blend-mode:overlay;animation:grainShift 8s ease-in-out infinite;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}

  .page{position:relative;z-index:1;}

  .nav{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid ${salon.colors.border}80;position:sticky;top:0;background:${salon.colors.bg}B3;backdrop-filter:blur(24px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);z-index:200;transition:all .4s var(--ease);}
  .logo-main{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:700;letter-spacing:2px;color:${salon.colors.text};cursor:pointer;}
  .logo-main span{color:${salon.colors.primary};}
  .logo-sub{font-size:9px;letter-spacing:4px;color:${salon.colors.textMuted};text-transform:uppercase;margin-top:1px;}
  .btn-gold{position:relative;overflow:hidden;background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});color:${salon.colors.onPrimary};border:none;padding:12px 28px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:all .35s var(--ease);border-radius:999px;box-shadow:0 4px 20px ${salon.colors.primary}66,inset 0 1px 0 rgba(255,255,255,.5);}
  .btn-gold::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.65) 0%,rgba(255,255,255,0) 50%);mix-blend-mode:overlay;pointer-events:none;}
  .btn-gold::before{content:"";position:absolute;top:0;left:-60%;width:35%;height:100%;background:linear-gradient(115deg,transparent 0%,rgba(255,255,255,.75) 50%,transparent 100%);animation:sweep 3.2s ease-in-out infinite;pointer-events:none;}
  .btn-gold:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 10px 32px ${salon.colors.primary}80,inset 0 1px 0 rgba(255,255,255,.6);}
  .btn-gold:active{transform:translateY(0) scale(.98);}
  .btn-gold:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
  .btn-gold:disabled::before{animation:none;}
  @keyframes sweep{0%{left:-60%;}40%{left:130%;}100%{left:130%;}}
  @media(prefers-reduced-motion:reduce){.btn-gold::before{animation:none;}}
  .btn-soft{background:${salon.colors.surface}99;backdrop-filter:blur(12px);color:${salon.colors.primaryLight};border:1px solid ${salon.colors.border};padding:12px 24px;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:all .35s var(--ease);border-radius:999px;}
  .btn-soft:hover{border-color:${salon.colors.primary};box-shadow:0 4px 14px ${salon.colors.primary}25;transform:translateY(-1px);}

  .hero{padding:74px 32px 60px;border-bottom:1px solid ${salon.colors.border};display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end;}
  .hero-eye{font-size:10px;letter-spacing:5px;color:${salon.colors.primary};text-transform:uppercase;margin-bottom:16px;}
  .hero-title{font-family:'Cormorant Garamond',serif;font-size:clamp(40px,6vw,68px);font-weight:700;line-height:1.05;color:${salon.colors.text};}
  .hero-title em{color:${salon.colors.primary};font-style:italic;}
  .hero-body{margin-top:16px;font-size:14px;color:${salon.colors.textMuted};line-height:1.9;font-weight:400;max-width:400px;}
  .hero-stats{display:flex;gap:40px;margin-top:34px;}
  .stat-n{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:600;color:${salon.colors.primary};}
  .stat-l{font-size:9px;letter-spacing:3px;color:${salon.colors.textMuted};text-transform:uppercase;margin-top:3px;}
  .hero-cta{display:flex;gap:10px;margin-top:34px;flex-wrap:wrap;}
  .badge-stars{color:${salon.colors.primary};font-size:15px;letter-spacing:2px;}
  .badge-text{font-size:11px;color:${salon.colors.textMuted};margin-top:4px;}

  .sec{padding:54px 32px;border-bottom:1px solid ${salon.colors.border};}
  .sec-eye{font-size:9px;letter-spacing:5px;color:${salon.colors.primary};text-transform:uppercase;margin-bottom:8px;}
  .sec-title{font-family:'Cormorant Garamond',serif;font-size:clamp(26px,3vw,38px);font-weight:600;color:${salon.colors.text};margin-bottom:6px;}
  .sec-desc{font-size:13px;color:${salon.colors.textMuted};margin-bottom:26px;}

  .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;}
  .cat-card{background:${salon.colors.surface}99;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid ${salon.colors.border}90;border-radius:28px;padding:14px;cursor:pointer;transition:transform .4s var(--ease-spring),border-color .3s var(--ease),box-shadow .3s var(--ease);box-shadow:0 4px 16px rgba(0,0,0,.25);}
  .cat-card:hover{transform:translateY(-6px) scale(1.015);box-shadow:0 20px 44px ${salon.colors.primary}38;border-color:${salon.colors.primary};}
  .cat-card.sel{border-color:${salon.colors.primary};box-shadow:0 0 0 1.5px ${salon.colors.primary},0 0 32px 3px ${salon.colors.primary}70;}
  .cat-card-img{width:100%;aspect-ratio:1/1;overflow:hidden;background:${salon.colors.bgAlt};border-radius:20px;}
  .cat-card-img img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--ease);}
  .cat-card:hover .cat-card-img img{transform:scale(1.1);}
  .cat-card-body{padding:14px 4px 4px;}
  .cat-name{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:${salon.colors.text};}
  .cat-arrow{margin-top:8px;font-size:10px;color:${salon.colors.primary};letter-spacing:2px;text-transform:uppercase;}

  .srv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;}
  .srv-card{background:${salon.colors.cardBlack};border:1px solid ${salon.colors.border}90;border-radius:20px;padding:15px 20px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;transition:transform .35s var(--ease),border-color .3s var(--ease),box-shadow .3s var(--ease);box-shadow:0 4px 14px rgba(0,0,0,.35);}
  .srv-card:hover{transform:translateY(-3px);border-color:${salon.colors.primary};box-shadow:0 10px 28px ${salon.colors.primary}30;}
  .srv-card.sel{border-color:${salon.colors.primary};box-shadow:0 0 0 1.5px ${salon.colors.primary},0 0 28px 3px ${salon.colors.primary}70;background:${salon.colors.bgAlt}CC;}
  .srv-name{font-size:14px;font-weight:500;color:${salon.colors.text};line-height:1.3;}
  .srv-dur{font-size:11px;color:${salon.colors.textMuted};margin-top:3px;}
  .srv-price{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:${salon.colors.primary};white-space:nowrap;}

  .sty-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px;}
  .sty-card{background:${salon.colors.surface}99;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid ${salon.colors.border}90;border-radius:24px;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;transition:transform .4s var(--ease-spring),border-color .3s var(--ease),box-shadow .3s var(--ease);box-shadow:0 4px 14px rgba(0,0,0,.22);padding-bottom:18px;}
  .sty-card:hover{transform:translateY(-5px) scale(1.02);border-color:${salon.colors.primary};box-shadow:0 14px 30px ${salon.colors.primary}30;}
  .sty-card.sel{border-color:${salon.colors.primary};box-shadow:0 0 0 1.5px ${salon.colors.primary},0 0 28px 3px ${salon.colors.primary}70;background:${salon.colors.bgAlt}CC;}
  .sty-av{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:${salon.colors.onPrimary};margin:24px auto 0;box-shadow:0 6px 18px ${salon.colors.primary}4a,inset 0 1px 0 rgba(255,255,255,.5);}
  .sty-card.any .sty-av{background:linear-gradient(135deg,${salon.colors.primaryLight},${salon.colors.primary});}
  .sty-card-body{padding:14px 12px 0;}
  .sty-name{font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:600;color:${salon.colors.text};}
  .sty-role{font-size:10px;color:${salon.colors.textMuted};margin-top:3px;}

  .rev-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;}
  .rev-card{background:${salon.colors.surface}99;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid ${salon.colors.border}90;border-radius:24px;padding:24px;box-shadow:0 4px 14px rgba(0,0,0,.22);transition:transform .35s var(--ease);}
  .rev-card:hover{transform:translateY(-3px);}
  .rev-stars{color:${salon.colors.primary};font-size:13px;letter-spacing:2px;margin-bottom:10px;}
  .rev-text{font-size:13px;color:${salon.colors.textMuted};line-height:1.7;}
  .rev-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:${salon.colors.text};margin-top:14px;}

  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:32px;}
  .contact-item{margin-bottom:16px;}
  .contact-k{font-size:9px;letter-spacing:3px;color:${salon.colors.primary};text-transform:uppercase;margin-bottom:5px;}
  .contact-v{font-size:14px;color:${salon.colors.text};line-height:1.6;}
  .contact-v a{color:${salon.colors.text};text-decoration:none;}
  .contact-v a:hover{color:${salon.colors.primary};}
  .social-row{display:flex;gap:10px;margin-top:6px;}
  .footer{padding:24px 32px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:11px;color:${salon.colors.textMuted};}

  .cal-days{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;}
  .cal-day{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 14px;background:${salon.colors.cardBlack};border:1px solid ${salon.colors.border}90;cursor:pointer;min-width:54px;border-radius:16px;transition:all .3s var(--ease);}
  .cal-day:hover{border-color:${salon.colors.primary};transform:translateY(-2px);}
  .cal-day.sel{background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});border-color:${salon.colors.primary};}
  .cal-day.sel .cal-dn,.cal-day.sel .cal-dd{color:${salon.colors.onPrimary};}
  .cal-dn{font-size:9px;letter-spacing:2px;color:${salon.colors.textMuted};text-transform:uppercase;}
  .cal-dd{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:${salon.colors.text};}
  .times-eye{font-size:9px;letter-spacing:4px;color:${salon.colors.primary};text-transform:uppercase;margin-bottom:10px;}
  .times-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px;}
  .t-btn{padding:10px 6px;background:${salon.colors.cardBlack};border:1px solid ${salon.colors.border}90;color:${salon.colors.textMuted};font-size:11px;cursor:pointer;text-align:center;font-family:'Jost',sans-serif;transition:all .3s var(--ease);border-radius:14px;}
  .t-btn:hover{border-color:${salon.colors.primary};color:${salon.colors.text};transform:translateY(-2px);}
  .t-btn.sel{background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});color:${salon.colors.onPrimary};border-color:${salon.colors.primary};font-weight:600;}

  .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .f-group{display:flex;flex-direction:column;gap:6px;}
  .f-group.full{grid-column:1/-1;}
  .f-label{font-size:9px;letter-spacing:3px;color:${salon.colors.primary};text-transform:uppercase;}
  .f-input{background:${salon.colors.surface}99;backdrop-filter:blur(12px);border:1px solid ${salon.colors.border}90;color:${salon.colors.text};padding:13px 16px;font-size:13px;font-family:'Jost',sans-serif;outline:none;transition:all .3s var(--ease);width:100%;border-radius:16px;}
  .f-input:focus{border-color:${salon.colors.primary};box-shadow:0 0 0 3px ${salon.colors.primary}20;}
  .f-input::placeholder{color:${salon.colors.textMuted}80;}

  .sum-box{background:${salon.colors.surface}99;backdrop-filter:blur(16px);border:1px solid ${salon.colors.border}90;padding:26px;margin-bottom:20px;border-radius:24px;box-shadow:0 6px 20px rgba(0,0,0,.25);}
  .sum-preview{display:flex;gap:14px;align-items:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid ${salon.colors.border};}
  .sum-icon{width:52px;height:52px;border-radius:16px;overflow:hidden;flex-shrink:0;background:${salon.colors.bgAlt};}
  .sum-icon img{width:100%;height:100%;object-fit:cover;}
  .sum-svc-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:${salon.colors.text};}
  .sum-svc-meta{font-size:11px;color:${salon.colors.textMuted};margin-top:2px;}
  .sum-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid ${salon.colors.bg};}
  .sum-k{font-size:10px;color:${salon.colors.textMuted};letter-spacing:1px;}
  .sum-v{font-size:12px;color:${salon.colors.text};font-weight:500;}
  .sum-total{display:flex;justify-content:space-between;padding-top:16px;margin-top:4px;}
  .sum-tl{font-size:10px;color:${salon.colors.primary};letter-spacing:3px;text-transform:uppercase;align-self:center;}
  .sum-tv{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:${salon.colors.primary};}

  .step-bar{display:flex;align-items:center;margin-bottom:40px;overflow-x:auto;padding-bottom:2px;}
  .step-item{display:flex;align-items:center;gap:6px;flex-shrink:0;}
  .step-circ{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;border:1.5px solid ${salon.colors.border};color:${salon.colors.textMuted};background:${salon.colors.surface};flex-shrink:0;transition:all .35s var(--ease);}
  .step-circ.active{border-color:${salon.colors.primary};color:${salon.colors.primary};background:${salon.colors.bgAlt};}
  .step-circ.done{border-color:${salon.colors.primary};color:${salon.colors.onPrimary};background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});}
  .step-txt{font-size:9px;letter-spacing:1px;color:${salon.colors.textMuted};text-transform:uppercase;white-space:nowrap;transition:color .3s;}
  .step-txt.active{color:${salon.colors.primary};}
  .step-ln{flex:1;height:1px;background:${salon.colors.border};min-width:10px;transition:background .3s;}
  .step-ln.done{background:${salon.colors.primary};}

  .bk-wrap{max-width:840px;margin:0 auto;padding:48px 32px;}

  .suc-wrap{text-align:center;padding:80px 32px;max-width:440px;margin:0 auto;animation:fadeUp .5s ease both;}
  .suc-icon{width:74px;height:74px;background:linear-gradient(135deg,${salon.colors.primary},${salon.colors.primaryLight});border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:32px;color:${salon.colors.onPrimary};animation:pop .6s cubic-bezier(.22,1.4,.36,1) both;}
  .suc-title{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:700;color:${salon.colors.text};margin-bottom:12px;}
  .suc-sub{font-size:13px;color:${salon.colors.textMuted};line-height:1.9;margin-bottom:24px;}
  .suc-ref{font-size:10px;color:${salon.colors.primary};letter-spacing:4px;text-transform:uppercase;margin-bottom:28px;padding:10px 22px;border:1px solid ${salon.colors.border};display:inline-block;border-radius:999px;background:${salon.colors.surface}99;backdrop-filter:blur(12px);}

  @media(max-width:640px){
    .nav{padding:12px 18px;}
    .hero{padding:48px 18px 40px;grid-template-columns:1fr;}
    .sec{padding:40px 18px;}
    .bk-wrap{padding:32px 18px;}
    .form-grid{grid-template-columns:1fr;}
    .srv-grid{grid-template-columns:1fr;}
    .contact-grid{grid-template-columns:1fr;gap:8px;}
  }
`;

export function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return <div style={{ animation: `fadeUp .4s cubic-bezier(.22,.68,0,1.2) ${delay}ms both` }}>{children}</div>;
}

export function Sparks() {
  const cols = [salon.colors.primary, salon.colors.primaryLight, salon.colors.cream];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 400, overflow: "hidden" }}>
      {Array.from({ length: 70 }).map((_, i) => {
        const sz = 5 + Math.random() * 8, circle = i % 2 === 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "-20px",
              left: `${Math.random() * 100}%`,
              width: `${sz}px`,
              height: circle ? `${sz}px` : `${sz * 0.45}px`,
              background: cols[i % cols.length],
              borderRadius: circle ? "50%" : "2px",
              animation: `fall ${2 + Math.random() * 2}s ease-in ${Math.random() * 0.6}s forwards`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"home" | "booking">("home");
  const [jumpCategory, setJumpCategory] = useState<string | null>(null);

  const startBooking = (categoryId?: string) => {
    setJumpCategory(categoryId ?? null);
    setView("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setView("home");
    setJumpCategory(null);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="bg">
        <div className="glow g1" />
        <div className="glow g2" />
        <div className="glow g3" />
        <div className="glow g4" />
        <div className="grain" />
      </div>

      <div className="page">
        <nav className="nav">
          <div onClick={goHome} style={{ cursor: "pointer" }}>
            <div className="logo-main">{salon.shortName.toUpperCase()}<span>.</span></div>
            <div className="logo-sub">Beauty Salon · {salon.contact.city}</div>
          </div>
          <button className="btn-gold" onClick={() => startBooking()}>Book Now</button>
        </nav>

        {view === "home" ? (
          <HomeView onBook={() => startBooking()} onSelectCategory={(id) => startBooking(id)} />
        ) : (
          <BookingWizard initialCategory={jumpCategory} onHome={goHome} />
        )}
      </div>
    </>
  );
}
