import { useState, useEffect, useRef } from "react";

// SVG Logo component matching the actual VOICEØ Ø emblem
const VoiceOLogo = ({ size = 32, color = "white" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="50" rx="32" ry="32" stroke={color} strokeWidth="7" fill="none"/>
    <line x1="20" y1="78" x2="80" y2="22" stroke={color} strokeWidth="7" strokeLinecap="round"/>
    <circle cx="80" cy="22" r="5" fill={color}/>
    <circle cx="20" cy="78" r="5" fill={color}/>
  </svg>
);

const VoiceOLogoBurgundy = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="50" rx="32" ry="32" stroke="#8B1A1A" strokeWidth="7" fill="none"/>
    <line x1="20" y1="78" x2="80" y2="22" stroke="#8B1A1A" strokeWidth="7" strokeLinecap="round"/>
    <circle cx="80" cy="22" r="5" fill="#8B1A1A"/>
    <circle cx="20" cy="78" r="5" fill="#8B1A1A"/>
  </svg>
);

const products = [
  {
    id: 1,
    name: "CORE TEE V1",
    collection: "BUILT FROM SILENCE",
    price: "£89",
    gsm: "280 GSM",
    material: "100% COTTON",
    tag: "NEW DROP",
    colors: ["#1a1a1a", "#F2F0EB", "#3A3A3A"],
    colorNames: ["VOID BLACK", "BONE WHITE", "WASHED GREY"],
    fit: "OVERSIZED",
    origin: "MADE IN TURKEY",
  },
  {
    id: 2,
    name: "DISTANCE TEE",
    collection: "GAMECHANGERS",
    price: "£89",
    gsm: "280 GSM",
    material: "100% COTTON",
    tag: "LIMITED",
    colors: ["#1a1a1a", "#F2F0EB", "#3A3A3A"],
    colorNames: ["VOID BLACK", "BONE WHITE", "WASHED GREY"],
    fit: "OVERSIZED",
    origin: "MADE IN TURKEY",
  },
  {
    id: 3,
    name: "SIGNAL TEE",
    collection: "GAMECHANGERS SERIES 001",
    price: "£89",
    gsm: "280 GSM",
    material: "100% COTTON",
    tag: "BESTSELLER",
    colors: ["#1a1a1a", "#1e2a3a", "#3A3A3A"],
    colorNames: ["VINTAGE BLACK", "FADED NAVY", "CHARCOAL"],
    fit: "OVERSIZED",
    origin: "MADE IN TURKEY",
  },
  {
    id: 4,
    name: "SWEATPANTS 003",
    collection: "GAMECHANGERS",
    price: "£129",
    gsm: "420 GSM",
    material: "FRENCH TERRY",
    tag: "LIMITED DROP",
    colors: ["#1e2a3a", "#1a1a1a"],
    colorNames: ["VINTAGE NAVY", "VOID BLACK"],
    fit: "RELAXED",
    origin: "MADE IN TURKEY",
  },
];

const reviews = [
  { name: "A. MORRISON", location: "LONDON", rating: 5, text: "Heavyweight quality. Wore it once and already had three people ask where I got it.", product: "CORE TEE V1" },
  { name: "J. REYES", location: "MADRID", rating: 5, text: "The fabric feels nothing like fast fashion. Dense, structured, exactly what the spec sheet says.", product: "DISTANCE TEE" },
  { name: "K. IBRAHIM", location: "ISTANBUL", rating: 5, text: "I've spent a lot on premium tees. VOICEØ sits above most of them. Sizing is precise.", product: "SIGNAL TEE" },
];

const collections = [
  { name: "CORE COLLECTION", desc: "ESSENTIALS. BUILT TO LAST.", items: "4 PIECES", year: "2025" },
  { name: "GAMECHANGERS", desc: "NOT FOR EVERYONE.", items: "6 PIECES", year: "2025" },
  { name: "SILENT SERIES", desc: "COMING SOON.", items: "RESTRICTED", year: "2025" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedColor, setSelectedColor] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleWishlist = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(i => i !== id) : [...w, id]);
  };

  return (
    <div style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif", background: "#000", color: "#fff", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 2px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .fade-up-1 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
        .fade-up-2 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
        .fade-up-3 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.6s both; }
        .fade-up-4 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.8s both; }
        .fade-up-5 { animation: fadeUp 1s cubic-bezier(0.16,1,0.3,1) 1.0s both; }
        .fade-in { animation: fadeIn 1.2s ease 0.1s both; }

        .nav-link {
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: color 0.3s;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
        }
        .nav-link:hover { color: rgba(255,255,255,1); }

        .product-card {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          transition: border-color 0.4s, transform 0.4s;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .product-card:hover { border-color: #333; transform: translateY(-2px); }

        .product-card:hover .card-overlay { opacity: 1; }
        .card-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.95), transparent);
          padding: 24px;
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }

        .btn-primary {
          background: #fff;
          color: #000;
          border: none;
          padding: 14px 32px;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-primary:hover { background: #e8e8e8; transform: translateY(-1px); }

        .btn-ghost {
          background: transparent;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 14px 32px;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          cursor: pointer;
          transition: border-color 0.3s, background 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .btn-ghost:hover { border-color: rgba(255,255,255,0.6); background: rgba(255,255,255,0.05); }

        .marquee-track { display: flex; animation: marquee 20s linear infinite; width: max-content; }

        .color-dot {
          width: 20px; height: 20px;
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid #333;
          transition: border-color 0.2s, transform 0.2s;
          flex-shrink: 0;
        }
        .color-dot:hover, .color-dot.active { border-color: #fff; transform: scale(1.15); }

        .section-label {
          font-size: 10px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          font-family: 'Inter', sans-serif;
          font-weight: 500;
        }

        .stat-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .review-card {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          padding: 32px;
        }

        .scroll-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .scroll-reveal.visible { opacity: 1; transform: translateY(0); }

        .hero-word {
          display: block;
          overflow: hidden;
        }
        .hero-word-inner {
          display: block;
        }

        .ticker-item {
          padding: 0 40px;
          font-size: 11px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          font-family: 'Inter', sans-serif;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        input, textarea {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          color: #fff;
          padding: 16px 20px;
          font-size: 13px;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.05em;
          outline: none;
          width: 100%;
          transition: border-color 0.3s;
        }
        input:focus, textarea:focus { border-color: #444; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }

        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: flex; }
          .hero-headline { font-size: clamp(3.5rem, 18vw, 6rem); }
        }
        @media (min-width: 769px) {
          .desktop-nav { display: flex; }
          .mobile-menu-btn { display: none; }
          .hero-headline { font-size: clamp(5rem, 13vw, 10rem); }
        }
      `}</style>

      {/* ─── NAV ─── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        height: "72px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(0,0,0,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <VoiceOLogo size={28} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "16px", letterSpacing: "0.25em", color: "#fff" }}>VOICEØ</span>
        </div>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ gap: "40px", alignItems: "center" }}>
          {["Collections", "Drops", "Brand", "Stockists"].map(l => (
            <a key={l} href="#" className="nav-link">{l}</a>
          ))}
        </div>

        {/* Desktop right */}
        <div className="desktop-nav" style={{ gap: "24px", alignItems: "center" }}>
          {/* Search */}
          <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: "4px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
          {/* Wishlist */}
          <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: "4px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          {/* Cart */}
          <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: "4px", position: "relative" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "#8B1A1A", borderRadius: "50%", width: "14px", height: "14px", fontSize: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>0</span>
          </button>
          <button className="btn-ghost" style={{ padding: "10px 20px" }}>SHOP NOW</button>
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: "6px" }}>
          <div style={{ width: "24px", height: "1.5px", background: "#fff" }}/>
          <div style={{ width: "24px", height: "1.5px", background: "#fff" }}/>
          <div style={{ width: "16px", height: "1.5px", background: "#fff" }}/>
        </button>
      </nav>

      {/* ─── MOBILE MENU ─── */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.97)",
        backdropFilter: "blur(20px)",
        opacity: menuOpen ? 1 : 0,
        visibility: menuOpen ? "visible" : "hidden",
        transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
        display: "flex", flexDirection: "column"
      }}>
        <div style={{ padding: "0 40px", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #111" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <VoiceOLogo size={28} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "16px", letterSpacing: "0.25em" }}>VOICEØ</span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px" }}>
          {["Collections", "Drops", "Brand", "Stockists"].map((l, i) => (
            <a key={l} href="#" onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2.5rem, 10vw, 4rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#fff",
              textDecoration: "none",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "16px",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 80 + 100}ms`
            }}>{l}</a>
          ))}
          <div style={{ marginTop: "40px", opacity: menuOpen ? 1 : 0, transition: "all 0.5s ease 500ms" }}>
            <button className="btn-ghost">SHOP NOW →</button>
          </div>
        </div>
        <div style={{ padding: "32px 40px", borderTop: "1px solid #111" }}>
          <p style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)" }}>ISTANBUL — AMSTERDAM — MADRID — EST. 2025</p>
        </div>
      </div>

      {/* ─── HERO ─── */}
      <section ref={heroRef} style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", overflow: "hidden" }}>
        {/* BG gradient */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(50,20,20,0.4) 0%, rgba(0,0,0,0.95) 70%)" }}/>
        
        {/* Fine grain texture overlay */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundSize: "256px" }}/>

        {/* Live indicator */}
        <div className="fade-in" style={{ position: "absolute", top: "90px", right: "40px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "6px", height: "6px", background: "#8B1A1A", borderRadius: "50%", display: "block", animation: "pulse-dot 2s infinite" }}/>
          <span style={{ fontSize: "9px", letterSpacing: "0.25em", color: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif" }}>DROP 001 — LIVE</span>
        </div>

        {/* Hero content */}
        <div style={{ position: "relative", padding: "0 40px 80px", maxWidth: "1400px" }}>
          {/* Eyebrow */}
          <div className="fade-up-1" style={{ marginBottom: "24px", display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "32px", height: "1px", background: "rgba(255,255,255,0.3)" }}/>
            <span className="section-label">BUILT FROM SILENCE — EST. 2025</span>
          </div>

          {/* Headline */}
          <div className="fade-up-2" style={{ marginBottom: "32px" }}>
            <h1 className="hero-headline" style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              textTransform: "uppercase",
              color: "#fff"
            }}>
              SILENCE<br/>
              <span style={{ color: "rgba(255,255,255,0.15)", WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>SHAPES</span><br/>
              EVERYTHING.
            </h1>
          </div>

          {/* Sub + CTA row */}
          <div className="fade-up-3" style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ maxWidth: "400px" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.5)", letterSpacing: "0.02em", marginBottom: "32px" }}>
                Premium heavyweight streetwear built for those who<br/>build themselves from nothing.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button className="btn-primary">SHOP COLLECTION</button>
                <button className="btn-ghost">EXPLORE BRAND</button>
              </div>
            </div>

            {/* Stats */}
            <div className="fade-up-4" style={{ display: "flex", gap: "40px" }}>
              {[["280–420", "GSM FABRIC"], ["100%", "COTTON"], ["MADE IN", "TURKEY"]].map(([val, label]) => (
                <div key={label} style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "18px", letterSpacing: "-0.02em" }}>{val}</div>
                  <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", marginTop: "4px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="fade-up-5" style={{ position: "absolute", bottom: "80px", right: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }}/>
            <span style={{ fontSize: "9px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>SCROLL</span>
          </div>
        </div>
      </section>

      {/* ─── TICKER ─── */}
      <div style={{ borderTop: "1px solid #111", borderBottom: "1px solid #111", padding: "16px 0", overflow: "hidden" }}>
        <div className="marquee-track">
          {[...Array(2)].map((_, outer) => (
            ["BUILT FROM SILENCE", "•", "280 GSM HEAVYWEIGHT", "•", "MADE IN TURKEY", "•", "VINTAGE ENZYME WASH", "•", "GAMECHANGERS ONLY", "•", "EST. 2025", "•"].map((item, i) => (
              <span key={`${outer}-${i}`} className="ticker-item">{item}</span>
            ))
          ))}
        </div>
      </div>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "60px" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "12px" }}>DROP 001</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em", lineHeight: 1 }}>FEATURED<br/>PIECES</h2>
          </div>
          <button className="btn-ghost">VIEW ALL →</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2px" }}>
          {products.map((p, i) => (
            <div key={p.id} className="product-card">
              {/* Product visual */}
              <div style={{ aspectRatio: "3/4", background: `linear-gradient(160deg, #111 0%, #0a0a0a 100%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Placeholder product visual */}
                <div style={{ textAlign: "center" }}>
                  <VoiceOLogo size={48} color="rgba(255,255,255,0.08)" />
                  <div style={{ marginTop: "20px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.08)", textTransform: "uppercase" }}>
                    {p.name}
                  </div>
                </div>

                {/* Tag */}
                <div style={{ position: "absolute", top: "16px", left: "16px", background: p.tag === "LIMITED" || p.tag === "LIMITED DROP" ? "#8B1A1A" : "#fff", color: p.tag === "LIMITED" || p.tag === "LIMITED DROP" ? "#fff" : "#000", padding: "4px 10px", fontSize: "9px", letterSpacing: "0.2em", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                  {p.tag}
                </div>

                {/* Wishlist */}
                <button onClick={() => toggleWishlist(p.id)} style={{ position: "absolute", top: "12px", right: "12px", background: "none", border: "none", cursor: "pointer", color: wishlist.includes(p.id) ? "#8B1A1A" : "rgba(255,255,255,0.3)", transition: "color 0.2s" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.includes(p.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>

                {/* Hover overlay */}
                <div className="card-overlay">
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>QUICK ADD</button>
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "13px", letterSpacing: "0.1em" }}>{p.name}</p>
                    <p style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.35)", marginTop: "2px" }}>{p.collection}</p>
                  </div>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "14px" }}>{p.price}</p>
                </div>
                
                {/* Colors */}
                <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
                  {p.colors.map((c, ci) => (
                    <button
                      key={ci}
                      className={`color-dot ${(selectedColor[p.id] ?? 0) === ci ? "active" : ""}`}
                      style={{ background: c }}
                      onClick={() => setSelectedColor(s => ({ ...s, [p.id]: ci }))}
                      title={p.colorNames[ci]}
                    />
                  ))}
                </div>
                
                {/* Specs */}
                <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #1a1a1a", display: "flex", gap: "16px" }}>
                  <span style={{ fontSize: "9px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)" }}>{p.gsm}</span>
                  <span style={{ fontSize: "9px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)" }}>{p.material}</span>
                  <span style={{ fontSize: "9px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)" }}>{p.fit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── BRAND STORY ─── */}
      <section style={{ padding: "100px 40px", borderTop: "1px solid #111", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <div>
          <p className="section-label" style={{ marginBottom: "24px" }}>THE PHILOSOPHY</p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "32px" }}>
            VOICEØ WASN'T<br/>CREATED TO FOLLOW<br/>FASHION.
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.9, color: "rgba(255,255,255,0.5)", marginBottom: "24px" }}>
            It was created to represent identity. Every garment is designed intentionally. Built slowly. Built carefully. Built to last.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.9, color: "rgba(255,255,255,0.35)" }}>
            Every product should feel like an investment — not a purchase. Silence creates power. Identity creates influence.
          </p>
          <div style={{ marginTop: "48px", paddingTop: "48px", borderTop: "1px solid #1a1a1a", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px" }}>
            {[["2025", "EST."], ["TR", "ORIGIN"], ["100%", "COTTON"]].map(([v, l]) => (
              <div key={l}>
                <div className="stat-number">{v}</div>
                <div className="section-label" style={{ marginTop: "8px" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual side */}
        <div style={{ position: "relative" }}>
          <div style={{ aspectRatio: "4/5", background: "linear-gradient(160deg, #111 0%, #0a0a0a 100%)", border: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <VoiceOLogo size={80} color="rgba(255,255,255,0.06)" />
            </div>
            <div style={{ position: "absolute", bottom: "24px", left: "24px" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "11px", letterSpacing: "0.2em" }}>VOICEØ</p>
              <p style={{ fontSize: "9px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)", marginTop: "2px" }}>BUILT FROM SILENCE</p>
            </div>
          </div>
          {/* Burgundy accent line */}
          <div style={{ position: "absolute", bottom: "-1px", left: 0, right: 0, height: "2px", background: "#8B1A1A" }}/>
        </div>
      </section>

      {/* ─── COLLECTIONS GRID ─── */}
      <section style={{ padding: "100px 40px", borderTop: "1px solid #111" }}>
        <div style={{ marginBottom: "60px" }}>
          <p className="section-label" style={{ marginBottom: "12px" }}>2025</p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>COLLECTIONS</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2px" }}>
          {collections.map((c, i) => (
            <div key={c.name} style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", padding: "48px 32px", cursor: "pointer", position: "relative", overflow: "hidden", transition: "border-color 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#333"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#1a1a1a"}
            >
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.25)", marginBottom: "24px" }}>0{i + 1}</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "22px", letterSpacing: "-0.02em", marginBottom: "12px" }}>{c.name}</h3>
              <p style={{ fontSize: "11px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", marginBottom: "32px" }}>{c.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)" }}>{c.items}</span>
                <span style={{ fontSize: "18px", color: "rgba(255,255,255,0.3)" }}>→</span>
              </div>
              {c.name === "SILENT SERIES" && (
                <div style={{ position: "absolute", top: "16px", right: "16px" }}>
                  <VoiceOLogoBurgundy size={20} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── BENEFITS ─── */}
      <section style={{ padding: "80px 40px", borderTop: "1px solid #111", borderBottom: "1px solid #111" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "40px" }}>
          {[
            ["⬡", "PREMIUM FABRICS", "280–450 GSM cotton"],
            ["◈", "LIMITED DROPS", "Restricted quantities"],
            ["⊕", "WORLDWIDE SHIP", "Istanbul · Amsterdam · Madrid"],
            ["◻", "SECURE PAYMENT", "Encrypted checkout"],
            ["↺", "EASY RETURNS", "14 day window"],
            ["✦", "MADE IN TURKEY", "Factory direct quality"],
          ].map(([icon, title, sub]) => (
            <div key={title} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "24px", marginBottom: "16px", color: "rgba(255,255,255,0.2)" }}>{icon}</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "11px", letterSpacing: "0.2em", marginBottom: "6px" }}>{title}</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "60px" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "12px" }}>VERIFIED BUYERS</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}>WHAT THEY SAY</h2>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "48px", letterSpacing: "-0.03em" }}>5.0</div>
            <div style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)" }}>AVERAGE RATING</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2px" }}>
          {reviews.map((r) => (
            <div key={r.name} className="review-card">
              <div style={{ display: "flex", gap: "4px", marginBottom: "20px" }}>
                {[...Array(r.rating)].map((_, i) => (
                  <span key={i} style={{ color: "#8B1A1A", fontSize: "12px" }}>★</span>
                ))}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.7)", marginBottom: "24px" }}>"{r.text}"</p>
              <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: "16px", display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "12px", letterSpacing: "0.1em" }}>{r.name}</div>
                  <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)", marginTop: "2px" }}>{r.location}</div>
                </div>
                <div style={{ fontSize: "10px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)" }}>{r.product}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section style={{ padding: "100px 40px", borderTop: "1px solid #111", background: "#050505" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <VoiceOLogo size={48} />
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "-0.03em", marginTop: "32px", marginBottom: "16px" }}>
            JOIN THE VOICEØ<br/>COMMUNITY
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em", lineHeight: 1.7, marginBottom: "40px" }}>
            Exclusive drops. Member access. Early releases.<br/>No spam. Only substance.
          </p>
          <div style={{ display: "flex", gap: "0" }}>
            <input type="email" placeholder="YOUR EMAIL ADDRESS" style={{ flex: 1, borderRight: "none" }} />
            <button className="btn-primary" style={{ whiteSpace: "nowrap", borderLeft: "none" }}>JOIN →</button>
          </div>
          <p style={{ fontSize: "10px", letterSpacing: "0.1em", color: "rgba(255,255,255,0.2)", marginTop: "16px" }}>BY JOINING YOU AGREE TO OUR PRIVACY POLICY</p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ padding: "60px 40px 40px", borderTop: "1px solid #111" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "60px", marginBottom: "60px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <VoiceOLogo size={28} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "16px", letterSpacing: "0.25em" }}>VOICEØ</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", lineHeight: 1.8, color: "rgba(255,255,255,0.35)", maxWidth: "280px", marginBottom: "24px" }}>
              Premium heavyweight streetwear. Built from silence. Designed for those who define their own future.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              {["IG", "TK", "YT"].map(s => (
                <a key={s} href="#" style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}
                >{s}</a>
              ))}
            </div>
          </div>
          {[
            ["SHOP", ["All Products", "Tees", "Hoodies", "Sweatpants", "Accessories"]],
            ["INFO", ["Brand Story", "Stockists", "Size Guide", "Shipping"]],
            ["LEGAL", ["Privacy Policy", "Returns", "Terms", "Contact"]],
          ].map(([title, links]) => (
            <div key={title}>
              <p className="section-label" style={{ marginBottom: "20px" }}>{title}</p>
              {links.map(l => (
                <a key={l} href="#" style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)", textDecoration: "none", marginBottom: "10px", letterSpacing: "0.05em", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}
                >{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #111", paddingTop: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            © 2025 VOICEØ. ALL RIGHTS RESERVED.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            ISTANBUL — AMSTERDAM — MADRID
          </p>
        </div>
      </footer>
    </div>
  );
}
