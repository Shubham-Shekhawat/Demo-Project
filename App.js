import { useState, useEffect, useRef } from "react";

const IMAGE_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNLuWyHdsHMIyf-rROjGiE7fErtkcMndTIWA&s";

const cards = [
  { id: 1, side: "left", active: false },
  { id: 2, side: "right", active: true },
  { id: 3, side: "left", active: false },
  { id: 4, side: "right", active: false },
];

function PhotoCard({ imgSrc, isActive, isLeft, refCallback, isHovered }) {
  const baseRotate = isLeft ? -7 : 7;

  return (
    <div
      ref={refCallback}
      style={{
        width: isActive ? 260 : 210,
        height: isActive ? 200 : 165,
        borderRadius: 16,
        overflow: "hidden",
        flexShrink: 0,
        cursor: "pointer",
        position: "relative",
        zIndex: isHovered || isActive ? 10 : 2,
        transform: (isHovered || isActive)
          ? "rotate(0deg) scale(1.08)"
          : `rotate(${baseRotate}deg)`,
        boxShadow: (isHovered || isActive)
          ? "0 30px 70px rgba(0,0,0,0.75)"
          : "0 15px 35px rgba(0,0,0,0.6)",
        transition: "transform 0.45s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease",
      }}
    >
      <img
        src={imgSrc}
        alt="Maggie Party"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 20%",
          display: "block",
          filter: (isHovered || isActive)
            ? "brightness(1.15) saturate(1.1)"
            : "brightness(0.68) saturate(0.85)",
          transition: "filter 0.4s ease",
        }}
      />
    </div>
  );
}

function MaggieParty() {
  const cardRefs = useRef([]);
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [pathD, setPathD] = useState("");

  // State to track which card is being hovered (by index)
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const cards = [
    { id: 1, side: "left", active: false },
    { id: 2, side: "right", active: false },
    { id: 3, side: "left", active: false },
    { id: 4, side: "right", active: false },
  ];

  function buildPath() {
    if (!svgRef.current || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const points = cardRefs.current
      .map((ref) => {
        if (!ref) return null;
        const rect = ref.getBoundingClientRect();
        return {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        };
      })
      .filter(Boolean);

    if (points.length < 2) return;

    let d = `M ${points[0].x} ${points[0].y - 80}`;

    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midY = (p0.y + p1.y) / 2;
      d += ` C ${p0.x + (p0.x < p1.x ? 60 : -60)} ${midY - 30}, 
             ${p1.x + (p0.x < p1.x ? -60 : 60)} ${midY + 30}, 
             ${p1.x} ${p1.y}`;
    }

    d += ` L ${points[points.length - 1].x} ${points[points.length - 1].y + 100}`;
    setPathD(d);
  }

  useEffect(() => {
    const t = setTimeout(buildPath, 150);
    window.addEventListener("resize", buildPath);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", buildPath);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        background: "#0a0a0f",
        minHeight: "100vh",
        width: "100%",
        padding: "80px 20px 120px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Connecting Curved Path */}
      <svg
        ref={svgRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <path
          d={pathD}
          stroke="#1f1f2e"
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={pathD}
          stroke="#2a2a3a"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Cards */}
      <div style={{ maxWidth: 820, margin: "0 auto", position: "relative", zIndex: 2 }}>
        {cards.map((card, i) => {
          const isLeft = card.side === "left";
          const isHovered = hoveredIndex === i;

          return (
            <div
              key={card.id}
              style={{
                display: "flex",
                flexDirection: isLeft ? "row" : "row-reverse",
                alignItems: "center",
                marginBottom: i < cards.length - 1 ? 110 : 0,
                gap: "40px",
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(-1)}
            >
              <PhotoCard
                imgSrc={IMAGE_URL}
                isActive={card.active}
                isLeft={isLeft}
                refCallback={(el) => (cardRefs.current[i] = el)}
                isHovered={isHovered} 
              />

              {/* Text */}
              <div
                style={{
                  flex: 1,
                  padding: isLeft ? "0 30px 0 0" : "0 0 0 30px",
                  textAlign: isLeft ? "left" : "right",
                }}
              >
                <div
                  style={{
                    fontSize: (card.active || isHovered) ? "23px" : "17px",
                    fontWeight: (card.active || isHovered) ? "600" : "400",
                    color: (card.active || isHovered) ? "#f0f0f0" : "#555",
                    lineHeight: 1.35,
                    textShadow: (card.active || isHovered)
                      ? "0 0 25px rgba(255, 110, 70, 0.65)"
                      : "none",
                    transition: "all 0.45s cubic-bezier(0.34,1.56,0.64,1)",
                    letterSpacing: (card.active || isHovered) ? "-0.01em" : "0",
                  }}
                >
                  Late Night Maggie<br />Party for the boost
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeroSection() {
  const bottomTags = [
    "Focused",
    "Collaborative",
    "United",
    "Vibrant",
    "Dynamic",
    "Motivated",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=Caveat:wght@500;600&display=swap');
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes pulseBlob {
          0%, 100% { opacity: .45; }
          50%       { opacity: .7; }
        }
        .hero-blob { animation: pulseBlob 5s ease-in-out infinite; }
        .tag-float { animation: floatY 4s ease-in-out infinite; }
        .cta-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 32px rgba(220,60,100,.65) !important;
        }
        .cta-btn { transition: transform .22s ease, box-shadow .22s ease; }
      `}</style>

      <section
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "#0b0b14",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Inter', sans-serif",
          position: "relative",
          overflow: "hidden",
          padding: "60px 24px",
          boxSizing: "border-box",
        }}
      >
        <div
          className="hero-blob"
          style={{
            position: "absolute",
            top: "-80px",
            left: "-100px",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(175,55,210,.55) 0%,rgba(140,35,185,.28) 42%,transparent 70%)",
            filter: "blur(55px)",
            pointerEvents: "none",
          }}
        />

        <div
          className="hero-blob"
          style={{
            position: "absolute",
            bottom: "-80px",
            right: "-80px",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(155,45,195,.4) 0%,rgba(120,25,160,.18) 48%,transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
            animationDelay: ".9s",
          }}
        />

        <div style={{ position: "relative", width: "100%", maxWidth: 1040 }}>
          <div
            className="tag-float"
            style={{ position: "absolute", top: -20, left: 32, zIndex: 5 }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "6px 20px",
                borderRadius: 9999,
                background: "rgba(18,18,32,.88)",
                border: "1px solid rgba(255,255,255,.18)",
                color: "rgba(255,255,255,.88)",
                fontSize: 13,
                fontWeight: 500,
                backdropFilter: "blur(10px)",
              }}
            >
              Fun
            </span>
          </div>

          <div
            className="tag-float"
            style={{
              position: "absolute",
              top: -20,
              right: 32,
              zIndex: 5,
              animationDelay: ".35s",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "6px 20px",
                borderRadius: 9999,
                background: "rgba(18,18,32,.88)",
                border: "1px solid rgba(255,255,255,.18)",
                color: "rgba(255,255,255,.88)",
                fontSize: 13,
                fontWeight: 500,
                backdropFilter: "blur(10px)",
              }}
            >
              Inclusive
            </span>
          </div>

          <div
            style={{
              borderRadius: 200,
              background: "rgba(255,255,255,.035)",
              border: "1px solid rgba(255,255,255,.09)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              padding: "100px 64px 46px",
              textAlign: "center",
              boxShadow:
                "0 0 70px rgba(160,55,220,.11),inset 0 1px 0 rgba(255,255,255,.05)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 80,
                left: 120,
                transform: "rotate(-20deg)",
                transformOrigin: "left center",
              }}
            >
              <span
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: 35,
                  color: "#f472b6",
                  fontWeight: 500,
                }}
              >
                we are the team of
              </span>
              <svg
                style={{ position: "absolute", right: -50, top: 10 }}
                width="44"
                height="60"
                viewBox="0 0 24 20"
                fill="none"
              >
                <path
                  d="M2 4 C7 1, 16 3, 20 12 C21 15, 19 18, 16 16"
                  stroke="#f472b6"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M14 14 L16 16 L13 17"
                  stroke="#f472b6"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1
              style={{
                margin: "10px 0 18px",
                fontSize: "clamp(2rem,5.5vw,3.5rem)",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-.025em",
                lineHeight: 1.1,
              }}
            >
              20+Talented Folks
            </h1>

            <p
              style={{
                margin: "0 auto 32px",
                maxWidth: 420,
                fontSize: 14,
                lineHeight: 1.8,
                color: "rgba(255,255,255,.48)",
              }}
            >
              From passion-driven dedication to impactful contribution,
              <br />
              we do it all here. We are growing and will be excited to hear
              <br />
              from you !
            </p>

            <button
              className="cta-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 32px",
                borderRadius: 9999,
                background: "linear-gradient(135deg,#e0547a 0%,#d63e3e 100%)",
                border: "none",
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'Inter',sans-serif",
                boxShadow: "0 0 20px rgba(220,65,95,.38)",
              }}
            >
              Join our team →
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 10,
                marginTop: 18,
                flexWrap: "wrap",
                padding: "0 8px",
              }}
            >
              {bottomTags.map((tag, i) => (
                <span
                  key={tag}
                  className="tag-float"
                  style={{
                    display: "inline-block",
                    padding: "5px 15px",
                    borderRadius: 9999,
                    background: "rgba(255,255,255,.055)",
                    border: "1px solid rgba(255,255,255,.10)",
                    color: "rgba(255,255,255,.42)",
                    fontSize: 12,
                    animationDelay: `${i * 0.22}s`,
                    animationDuration: `${4 + i * 0.2}s`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&family=Caveat:wght@400;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #080810;
    --bg2: #0d0d1a;
    --red: #e03060;
    --red2: #c0204a;
    --gray: #888;
    --white: #f0f0f0;
    --dim: #555;
  }

  body { background: var(--bg); color: var(--white); font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

  /* NAVBAR */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    background: linear-gradient(to bottom, rgba(8,8,16,0.95), transparent);
  }
  .nav-logo { font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 700; letter-spacing: 0.05em; }
  .nav-links { display: flex; gap: 36px; }
  .nav-links a { color: var(--gray); font-size: 0.85rem; cursor: pointer; transition: color 0.3s; text-decoration: none; }
  .nav-links a:hover { color: var(--white); }
  .nav-cta { background: var(--red); color: white; border: none; padding: 10px 22px; border-radius: 50px; font-size: 0.85rem; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: transform 0.2s, background 0.2s; }
  .nav-cta:hover { background: var(--red2); transform: scale(1.05); }

  /* SECTIONS */
  .section { min-height: 100vh; position: relative; }

  /* HERO / CATEGORY SECTION */
  .hero-section {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 8vw; min-height: 100vh; position: relative; overflow: hidden;
  }
    /* ==================== SWEEP SHADE EFFECT ==================== */
.hero-circle {
  position: relative;
  overflow: hidden;
  border: 4px solid #e03060;           /* your red border */
  box-shadow: 0 0 60px rgba(224,48,96,0.4), 
              0 0 140px rgba(255,100,60,0.15);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.hero-circle:hover {
  transform: scale(1.03);
}
.hero-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
/* The vertical color sweep from bottom to top */

.red-orange-sweep {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 120%,           /* starts from bottom center */
    rgba(255, 140, 60, 0.75) 10%,   /* bright orange */
    rgba(224, 48, 96, 0.65) 30%,    /* red */
    rgba(255, 80, 40, 0.35) 45%,
    transparent 65%
  );
  pointer-events: none;
  animation: redOrangeSweep 900ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
  opacity: 0.9;
}

/* Optional: Make it match your category color */
.sweep-shade {
  background: linear-gradient(
    to top,
    rgba(224, 48, 96, 0.38) 0%,     /* you can change this per category if you want */
    rgba(224, 48, 96, 0.10) 40%,
    transparent 70%
  );
}
@keyframes redOrangeSweep {
  0% {
    transform: translateY(70%) scale(1.1);
    opacity: 0.85;
  }
  60% {
    transform: translateY(-15%) scale(1);
    opacity: 0.95;
  }
  100% {
    transform: translateY(-80%) scale(0.95);
    opacity: 0;
  }
}
  .hero-left { position: relative; z-index: 2; }
  .hero-category-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 7vw, 6rem);
    font-weight: 900; color: var(--white);
    animation: slideInLeft 0.6s ease forwards;
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-40px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .hero-circle-wrap {
    position: relative; width: clamp(320px, 42vw, 580px); height: clamp(320px, 42vw, 580px);
    margin: 0 -4vw;
  }
  .hero-circle {
    width: 100%; height: 100%; border-radius: 50%; overflow: hidden;
    border: 4px solid var(--red);
    box-shadow: 0 0 60px rgba(224,48,96,0.3), 0 0 120px rgba(224,48,96,0.1);
    animation: pulseRing 3s ease-in-out infinite;
    cursor: pointer;
    transition: transform 0.15s ease;
  }
  .hero-circle:hover { transform: scale(1.03); }
  .hero-circle:active { transform: scale(0.97); }
  .hero-circle-wrap .click-hint {
    position: absolute; bottom: -36px; left: 50%; transform: translateX(-50%);
    font-size: 0.75rem; color: var(--dim); letter-spacing: 0.08em;
    display: flex; align-items: center; gap: 6px; white-space: nowrap;
    animation: hintBlink 2s ease-in-out infinite;
  }
  @keyframes hintBlink { 0%,100% { opacity: 0.4; } 50% { opacity: 0.9; } }
  .ripple-ring {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    width: 100%; height: 100%; border-radius: 50%;
    border: 3px solid var(--red); pointer-events: none;
    animation: rippleOut 0.6s ease-out forwards;
  }
  @keyframes rippleOut {
    from { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
    to   { transform: translate(-50%, -50%) scale(1.35); opacity: 0; }
  }
  @keyframes pulseRing {
    0%, 100% { box-shadow: 0 0 60px rgba(224,48,96,0.3), 0 0 120px rgba(224,48,96,0.1); }
    50% { box-shadow: 0 0 80px rgba(224,48,96,0.5), 0 0 160px rgba(224,48,96,0.2); }
  }
  .hero-circle img { width: 100%; height: 100%; object-fit: cover; }
  .hero-right { text-align: right; z-index: 2; }
  .hero-right h2 { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 3.5vw, 3rem); line-height: 1.2; }
  .hero-right h2 span.dim { color: var(--gray); font-weight: 400; }
  .hero-right h2 span.bold { color: var(--white); font-weight: 700; }
  .hero-right h2 span.big { font-size: 1.2em; }
  .explore-link { color: var(--red); font-size: 0.9rem; margin-top: 20px; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; transition: gap 0.3s; }
  .explore-link:hover { gap: 16px; }

  /* CATEGORY DOTS */
  .cat-dots { display: flex; gap: 10px; margin-top: 32px; justify-content: flex-end; }
  .cat-dot { width: 28px; height: 4px; border-radius: 2px; background: var(--dim); cursor: pointer; transition: all 0.3s; }
  .cat-dot.active { background: var(--red); width: 48px; }

  .maggie-text {
  transition: all 0.4s ease;
}

.maggie-text.active {
  color: #f0f0f0;
  text-shadow: 0 2px 10px rgba(255,255,255,0.1);
}

  /* MARQUEE TICKER */
  .ticker-wrap {
    overflow: hidden; white-space: nowrap;
    padding: 12px 0;
    background: transparent;
    position: absolute; bottom: 60px; left: 0; right: 0;
    transform: rotate(-2deg) scaleX(1.05);
  }
  .ticker-inner {
    display: inline-block;
    animation: tickerScroll 18s linear infinite;
  }
  @keyframes tickerScroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .ticker-item { display: inline-block; font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--dim); margin-right: 48px; }
  .ticker-item span { color: var(--red); margin-right: 12px; }

  /* GALLERY SECTION */
  .gallery-section {
  padding: 100px 6vw 120px;
  position: relative;
  overflow: hidden;
  background: #0a0a12;
}

/* Big curved arc - matches the screenshot */
.gallery-arc {
  position: absolute;
  top: -65%;
  left: 0%;
  transform: translateY(50%);
  width: 140%;
  height: 140%;
  border-radius: 50%;
  border: 3px solid rgba(255,255,255,0.08);
  pointer-events: none;
  z-index: 0;
}

  .toggle-bar { display: flex; justify-content: center; margin-bottom: 48px; position: relative; z-index: 2; }
  .toggle-wrap { background: #12121f; border-radius: 50px; padding: 5px; display: flex; gap: 4px; border: 1px solid #1e1e35; }
  .toggle-btn {
    padding: 10px 40px; border-radius: 50px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; transition: all 0.3s;
    background: transparent; color: var(--gray);
  }
  .toggle-btn.active { background: white; color: #111; font-weight: 600; }

  .photos-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px;
    max-width: 1000px; margin: 0 auto; position: relative; z-index: 2;
    align-items: center;
  }
  .photo-item {
    overflow: hidden; cursor: pointer;
    animation: fadeUp 0.4s ease forwards; opacity: 0;
    transition: transform 0.3s;
    height:250px;width:250px;
  }
  .photo-item:hover { transform: scale(1.04); }
  .photo-item.circle { border-top-left-radius: 50%; border-top-right-radius: 50%;
  border-bottom-left-radius: 50%;: aspect-ratio: 1; }
  .photo-item.rect   { border-radius: 18px; aspect-ratio: 3/4; }
  .photo-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .photo-item:nth-child(1) { animation-delay: 0.05s; }
  .photo-item:nth-child(2) { animation-delay: 0.1s; }
  .photo-item:nth-child(3) { animation-delay: 0.15s; }
  .photo-item:nth-child(4) { animation-delay: 0.2s; }
  .photo-item:nth-child(5) { animation-delay: 0.25s; }
  .photo-item:nth-child(6) { animation-delay: 0.3s; }
  .photo-item:nth-child(7) { animation-delay: 0.35s; }
  .photo-item:nth-child(8) { animation-delay: 0.4s; }

  .videos-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
    max-width: 960px; margin: 0 auto; position: relative; z-index: 2;
  }
  .video-item {
    border-radius: 20px; overflow: hidden; aspect-ratio: 3/4;
    cursor: pointer; position: relative;
    animation: fadeUp 0.4s ease forwards; opacity: 0;
    transition: transform 0.3s;
  }
  .video-item:hover { transform: scale(1.04); }
  .video-item img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(100%); display: block; }
  .video-item .play-overlay {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,0); transition: background 0.3s;
  }
  .video-item:hover .play-overlay { background: rgba(0,0,0,0.35); }
  .play-icon {
    width: 52px; height: 52px; border-radius: 50%;
    background: rgba(255,255,255,0.15); backdrop-filter: blur(6px);
    border: 2px solid rgba(255,255,255,0.3);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem; opacity: 0; transform: scale(0.7);
    transition: opacity 0.3s, transform 0.3s;
  }
  .video-item:hover .play-icon { opacity: 1; transform: scale(1); }
  .video-item:nth-child(1) { animation-delay: 0.05s; }
  .video-item:nth-child(2) { animation-delay: 0.12s; }
  .video-item:nth-child(3) { animation-delay: 0.2s; }

  /* LIGHTBOX */
  .lightbox {
    position: fixed; inset: 0; z-index: 999;
    display: flex; align-items: center; justify-content: center;
    animation: lbFadeIn 0.3s ease forwards;
  }
  @keyframes lbFadeIn { from { opacity: 0; } to { opacity: 1; } }
  .lightbox-bg { position: absolute; inset: 0; overflow: hidden; }
  .lightbox-bg-img {
    position: absolute; inset: -40px; background-size: cover; background-position: center;
    filter: blur(40px) brightness(0.25); transform: scale(1.1);
  }
  .lightbox-sides {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between;
    padding: 0 6vw; pointer-events: none;
  }
  .lightbox-side-img {
    width: 22vw; height: 75vh; border-radius: 16px; overflow: hidden; opacity: 0.45; filter: blur(6px);
    flex-shrink: 0;
  }
  .lightbox-side-img img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(100%); }
  .lightbox-main {
    position: relative; z-index: 2; width: min(520px, 38vw); border-radius: 20px; overflow: hidden;
    box-shadow: 0 20px 80px rgba(0,0,0,0.8);
    animation: lbScaleIn 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards;
  }
  @keyframes lbScaleIn { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .lightbox-main img { width: 100%; display: block; filter: grayscale(100%); }
  .lightbox-close {
    position: fixed; top: 24px; right: 28px; z-index: 1000;
    width: 44px; height: 44px; border-radius: 50%; border: 1px solid #444;
    background: rgba(10,10,20,0.8); color: white; font-size: 1.2rem;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(8px); transition: background 0.2s;
  }
  .lightbox-close:hover { background: var(--red); }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .gallery-dots { display: flex; justify-content: center; gap: 8px; margin-top: 32px; position: relative; z-index: 2; }
  .gdot { width: 40px; height: 3px; background: var(--dim); border-radius: 2px; cursor: pointer; transition: all 0.3s; }
  .gdot.active { background: var(--white); width: 60px; }

  /* ── RECENT SHOWS SECTION ── */

  .artist-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  position: relative;
  z-index: 3;
  width: 100%;
  padding: 0 8vw;
  margin-top: 40px;
}

.artist-img-wrap {
  position: relative;
  flex-shrink: 0;
}

.artist-img-arch {
  width: 380px;
  height: 380px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 0 80px rgba(255, 140, 60, 0.25);
  border: 8px solid rgba(255,255,255,0.08);
  transition: transform 0.4s ease;
}

.artist-img-arch:hover {
  transform: scale(1.03);
}

.artist-info {
  max-width: 420px;
  color: #ccc;
}

.artist-section-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 600;
  text-align: center;
  margin-bottom: 60px;
  color: #fff;
  position: relative;
  z-index: 3;
}
  .artist-section {
    position: relative; overflow: hidden;
    min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 80px 0;
  }
  .artist-section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 600;
    text-align: center; margin-bottom: 56px; color: var(--white);
    position: relative; z-index: 3;
  }

  .diag-strip {
    position: absolute; white-space: nowrap;
    font-size: 0.72rem; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(255,255,255,0.55);
    background: rgba(255,255,255,0.06);
    padding: 9px 0; width: 260%;
    display: flex; gap: 0;
    pointer-events: none; z-index: 1;
  }
  .diag-strip.top-left {
    top: -100px; left: -80%;
    transform: rotate(-35deg); transform-origin: center center;
  }
  .diag-strip.bottom-right {
    bottom: -200px; right: -80%;
    transform: rotate(-35deg); transform-origin: center center;
  }
  .diag-strip-inner {
    display: inline-flex; gap: 0;
    animation: diagScroll 12s linear infinite;
  }
  .diag-strip.bottom-right .diag-strip-inner {
    animation: diagScrollRev 12s linear infinite;
  }
  @keyframes diagScroll    { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes diagScrollRev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
  .diag-strip-inner span { padding: 0 20px; }
  .diag-strip-inner .star { color: rgba(255,255,255,0.8); }

  .artist-row {
    display: flex; align-items: center; justify-content: center;
    gap: 60px; position: relative; z-index: 3; width: 100%;
    padding: 0 8vw;
  }

  .artist-nav-btn {
    width: 50px; height: 50px; border-radius: 50%; flex-shrink: 0;
    border: 1px solid #2e2e45; background: rgba(10,10,22,0.85);
    color: white; font-size: 1.1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(8px); transition: all 0.22s; z-index: 4;
  }
  .artist-nav-btn:hover { background: var(--red); border-color: var(--red); transform: scale(1.08); }

  .artist-img-wrap {
    position: relative; flex-shrink: 0;
    width: clamp(260px, 30vw, 400px);
    overflow: visible;
     border-top-right-radius: 50%;
  }
  .artist-img-arch {
    width: 100%; aspect-ratio: 3/4;
    border-radius: 200px 200px 16px 16px;
    overflow: hidden; position: relative;
  }

  .artist-img-arch.slide-in {
    animation: artistSlideIn 0.52s cubic-bezier(0.22,1,0.36,1) forwards;
  }
  .artist-img-arch.slide-out {
    animation: artistSlideOut 0.3s ease-in forwards;
  }
  @keyframes artistSlideIn {
    from { transform: translateX(-70px); opacity: 0; }
    to   { transform: translateX(0);     opacity: 1; }
  }
  @keyframes artistSlideOut {
    from { transform: translateX(0);    opacity: 1; }
    to   { transform: translateX(60px); opacity: 0; }
  }

  .artist-img-arch img {
    width: 100%; height: 100%; object-fit: cover;
    display: block;
    transform: translateX(-12px) scale(1.06);
    transition: transform 0.55s cubic-bezier(0.22,1,0.36,1);
  }
  .artist-img-arch:hover img {
    transform: translateX(0) scale(1);
  }

  .artist-info { max-width: 400px; }
  .artist-info h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 2.8vw, 2.6rem); line-height: 1.25; margin-bottom: 16px;
  }
  .artist-info h2 .aname  { color: var(--white); font-weight: 700; }
  .artist-info h2 .adim   { color: #666; font-weight: 400; }
  .artist-info h2 .ahigh  { color: var(--white); font-weight: 600; }

  .artist-info.text-slide {
    animation: textSlideIn 0.5s cubic-bezier(0.22,1,0.36,1) 0.1s both;
  }
  @keyframes textSlideIn {
    from { transform: translateX(-30px); opacity: 0; }
    to   { transform: translateX(0);     opacity: 1; }
  }

  .artist-date {
    display: flex; align-items: center; gap: 8px;
    color: var(--gray); font-size: 0.82rem; margin-top: 8px;
  }

  /* TEAM SECTION */
  .team-section {
    padding: 60px 0 120px; position: relative; overflow: hidden;
    min-height: 100vh; display: flex; flex-direction: column; align-items: center;
  }
  .team-title {
    font-family: 'Playfair Display', serif; font-size: clamp(1.6rem, 3vw, 2.4rem);
    font-weight: 600; text-align: center; margin-bottom: 60px; color: var(--white);
  }

  .squad-arc {
    position: absolute; bottom: -10%; left: 50%; transform: translateX(-50%);
    width: 180%; padding-top: 90%; border-radius: 50%;
    border: 1px solid #1c1c30; pointer-events: none; z-index: 0;
  }

  .squad-orbit { position: relative; width: 100%; height: 540px; }

  .squad-main {
    position: absolute; left: 50%; top: 10px; transform: translateX(-50%);
    width: 220px; height: 220px; border-radius: 28px; overflow: hidden;
    border: 1.5px solid #2a2a40; z-index: 5;
    box-shadow: 0 8px 40px rgba(0,0,0,0.5);
    transition: opacity 0.4s ease;
  }
  .squad-main img { width: 100%; height: 100%; object-fit: cover; }

  .squad-arrow {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 48px; height: 48px; border-radius: 50%;
    border: 1px solid #2a2a40; background: rgba(8,8,16,0.85);
    color: white; font-size: 1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(8px); z-index: 10; transition: all 0.25s;
  }
  .squad-arrow:hover { background: var(--red); border-color: var(--red); }
  .squad-arrow.left  { left: calc(50% - 180px); }
  .squad-arrow.right { left: calc(50% + 132px); }

  .squad-side {
    position: absolute; border-radius: 50%; overflow: hidden;
    opacity: 0.55; transition: all 0.5s ease;
    border: 1.5px solid #1e1e35;
  }
  .squad-side img { width: 100%; height: 100%; object-fit: cover; }

  .squad-side.s0 { width: 150px; height: 150px; top: 110px; left: calc(50% - 340px); }
  .squad-side.s1 { width: 150px; height: 150px; top: 110px; left: calc(50% + 190px); }
  .squad-side.s2 { width: 110px; height: 110px; top: 310px; left: calc(50% - 440px); }
  .squad-side.s3 { width: 110px; height: 110px; top: 310px; left: calc(50% + 330px); }

  .squad-content { text-align: center; position: relative; z-index: 5; margin-top: -30px; }
  .squad-badge {
    display: inline-block; background: #0e2e20; color: #3ecf8e;
    font-size: 0.75rem; padding: 5px 16px; border-radius: 50px;
    margin-bottom: 14px; border: 1px solid #1a4a30;
    animation: contentSwap 0.4s ease forwards;
  }
  .squad-name {
    font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700; margin-bottom: 12px;
    animation: contentSwap 0.4s ease 0.05s forwards; opacity: 0;
  }
  .squad-desc {
    color: var(--gray); font-size: 0.9rem; max-width: 520px;
    margin: 0 auto 20px; line-height: 1.7;
    animation: contentSwap 0.4s ease 0.1s forwards; opacity: 0;
  }
  .squad-apply {
    color: #3ecf8e; font-size: 0.85rem; display: inline-flex;
    align-items: center; gap: 8px; cursor: pointer;
    animation: contentSwap 0.4s ease 0.15s forwards; opacity: 0;
  }
  @keyframes contentSwap {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  

  /* =====================
   ABOUT SECTION WRAPPER
===================== */

.about-section {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #07070f;
  overflow: hidden;
  padding: 80px 24px;
}

/* =====================
   BACKGROUND BLOBS
===================== */

.about-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(150px);
  opacity: 0.35;
  z-index: 0;
}

.about-blob.left {
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, #9f2a6e 0%, transparent 70%);
  left: -140px;
  top: 22%;
}

.about-blob.right {
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, #6b1a4a 0%, transparent 70%);
  right: -120px;
  bottom: 12%;
}

/* =====================
   MAIN CAPSULE CARD
===================== */

.about-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1120px;
  min-height: 420px;

  padding: 82px 120px 88px;
  text-align: center;

  background: radial-gradient(
    120% 140% at 50% 35%,
    rgba(28, 28, 52, 0.96) 0%,
    rgba(8, 8, 14, 0.98) 65%
  );

  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);

  box-shadow:
    0 40px 120px rgba(0, 0, 0, 0.85),
    inset 0 0 140px rgba(255, 80, 150, 0.2);

  backdrop-filter: blur(32px);
}

/* =====================
   HANDWRITING LINE
===================== */

.about-handwriting {
  font-family: 'Caveat', cursive;
  font-size: 1.3rem;
  color: #ff6fae;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  margin-bottom: 8px;
  font-weight: 500;
  transform: translateY(4px);
}

.about-handwriting svg {
  width: 36px;
  height: auto;
}

/* =====================
   HEADLINE
===================== */

.about-headline {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3.4rem, 6.2vw, 4.8rem);
  font-weight: 900;

  color: #ffffff;
  letter-spacing: -0.045em;

  transform: rotate(-2deg);

  
`;

const categories = [
  {
    name: "Singers",
    color: "#e03060",
    img: "https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2025/04/HD-wallpaper-arjith-singh-bollywood-singerITG-1745563735262.jpg?size=*:900",
  },
  {
    name: "Comedians",
    color: "#c0204a",
    img: "https://images.indianexpress.com/2025/08/zakir-khan-1600-e1755785378894.jpg?w=1200",
  },
  {
    name: "Dancers",
    color: "#a01040",
    img: "https://static.toiimg.com/thumb/111454223/111454223.jpg?height=746&width=420&resizemode=76&imgsize=80838",
  },
  //   { name: "DJs", color: "#802030", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80" },
];

const galleryPhotos = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoDWbskJgUkgt3gD0IGQb4nMPWd_TMRWu9-Q&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhBp5ixl9cAw6G656HSJ25wra0jfCEoXoYbw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoDWbskJgUkgt3gD0IGQb4nMPWd_TMRWu9-Q&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhBp5ixl9cAw6G656HSJ25wra0jfCEoXoYbw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJG209PTSYH4F-nLLH6jPi0VHHUGUMnzbkEQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoHK85zp458KpCCD-MI-FKjKv9uSZmLHwpxA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJG209PTSYH4F-nLLH6jPi0VHHUGUMnzbkEQ&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoHK85zp458KpCCD-MI-FKjKv9uSZmLHwpxA&s",
];

const galleryVideos = [
  "https://cdn1.wionews.com/prod/wion/images/2025/20250907/image-1757264359456.jpg?rect=(0,0,1200,900)&imwidth=800&imheight=600&format=webp&quality=medium",
  "https://cdn1.wionews.com/prod/wion/images/2025/20250907/image-1757264359456.jpg?rect=(0,0,1200,900)&imwidth=800&imheight=600&format=webp&quality=medium",
  "https://cdn1.wionews.com/prod/wion/images/2025/20250907/image-1757264359456.jpg?rect=(0,0,1200,900)&imwidth=800&imheight=600&format=webp&quality=medium",
];

const artists = [
  {
    name: "Arijit Singh",
    event: "performed at a live concert at Wembley Arena.",
    location: "Wembley Arena",
    date: "22 November 2023",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlb4-hSjDCpf0tbVqW4tf49WGaOhM--dc9Jg&s",
  },
  {
    name: "Zakir Khan",
    event: "hosted at Pune for a special evening at Meesho.",
    location: "Pune",
    date: "14 March 2023",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQztHooCRX2Jv-ywuxyLG7VrAzDZT3-EEXpNCihHFqw5nUQZLPk0U8aIfSp5bPFaWRpBl-RyDlJEnJdxSHPQlcmpGACPI0h3TopIRJLzuVf&s=10",
  },
  {
    name: "Nora Fatehi",
    event: "performed at Pune for an event hosted by XYZ.",
    location: "Pune",
    date: "14 March 2023",
    img: "data:image/jpeg;base64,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",
  },
];

const teams = [
  {
    name: "Design Dynamos",
    members: 5,
    desc: "The artists behind the visuals. These design superheroes bring ideas to life, painting our projects with creativity and imagination.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSAZB3Fumwn2gyysMa9RSeKuwZghUWgYaYsw&s",
  },
  {
    name: "Tech Titans",
    members: 8,
    desc: "The engineers who power the platform. From seamless APIs to blazing-fast UIs, they build the backbone of every experience.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq0CZTdSGQu94pOmHSUcR_eJUHFxMfAX7ZyQ&s",
  },
  {
    name: "Growth Gurus",
    members: 6,
    desc: "The storytellers and marketers who amplify every voice. They craft campaigns that connect artists to their biggest audiences.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    name: "Ops Avengers",
    members: 4,
    desc: "The backbone of Lumina's day-to-day magic. They keep every show on the road — on time, every time, without fail.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQiUvtYCuHnxrQ9iJVqomIDZ-QUVdSUwyKgQ&s",
  },
];

const arcWords = [
  "Focused",
  "Collaborative",
  "United",
  "Vibrant",
  "Dynamic",
  "Motivated",
];

export default function LuminaApp() {
  const [activeCat, setActiveCat] = useState(0);
  const [galleryTab, setGalleryTab] = useState("Photos");
  const [activeArtist, setActiveArtist] = useState(0);
  const [activeTeam, setActiveTeam] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [slideAnim, setSlideAnim] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.15 },
    );
    document
      .querySelectorAll(".fade-in-up")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveSection(Number(e.target.dataset.idx));
          }
        }),
      { threshold: 0.4 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const cur = categories[activeCat];
  const tickerText = Array(6)
    .fill([
      "HEADLIGHTS OF TODAY ★",
      "LUMINA CREATIVE STUDIO ★",
      "BOOK ARTISTS ONLINE ★",
      "100+ CATEGORIES ★",
    ])
    .flat();

  return (
    <>
      <style>{styles}</style>

      {/* NAVBAR */}
      {/* <nav className="navbar">
        <div className="nav-logo">✦ LUMINA</div>
        <div className="nav-links">
          <a>Artists</a>
          <a>Events</a>
          <a>Categories</a>
          <a>About</a>
        </div>
        <button className="nav-cta">Book Now →</button>
      </nav> */}

      {/* PAGE INDICATOR */}
      <div className="page-indicator">
        {["Hero", "Gallery", "Artist", "Team", "About"].map((_, i) => (
          <div
            key={i}
            className={`page-dot ${activeSection === i ? "active" : ""}`}
          />
        ))}
      </div>

      {/* SECTION 1: HERO */}
      <section
        className="section hero-section"
        data-idx="0"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(${activeCat === 0 ? "224,48,96" : activeCat === 1 ? "140,20,60" : activeCat === 2 ? "90,10,50" : "60,10,40"},0.12) 0%, transparent 70%), var(--bg)`,
        }}
      >
        <div
          className="glow-orb"
          style={{
            width: 400,
            height: 400,
            background: cur.color,
            top: "20%",
            left: "30%",
          }}
        />

        <div className="hero-left">
          <div key={activeCat} className="hero-category-name">
            {cur.name}
          </div>
        </div>

        <div className="hero-circle-wrap">
          <div className="hero-circle-wrap">
            <div className="hero-circle-wrap">
              <div
                className="hero-circle"
                key={activeCat}
                onClick={() => setActiveCat((p) => (p + 1) % categories.length)}
              >
                <img
                  src={cur.img}
                  alt={cur.name}
                  style={{ animation: "slideInLeft 0.5s ease" }}
                />

                {/* Red-Orange Sweep Highlight - moves from bottom to top */}
                <div className="red-orange-sweep" key={`sweep-${activeCat}`} />
              </div>

              
            </div>
          </div>
        </div>

        <div className="hero-right">
          <h2>
            <span className="dim">Choose</span>
            <br />
            <span className="dim">from </span>
            <span className="bold big">100+</span>
            <br />
            <span className="bold">Categories</span>
          </h2>
          <div className="explore-link">Explore all categories →</div>
          <div className="cat-dots">
            {categories.map((_, i) => (
              <div
                key={i}
                className={`cat-dot ${i === activeCat ? "active" : ""}`}
                onClick={() => setActiveCat(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: GALLERY */}
      <section className="section gallery-section fade-in-up" data-idx="1">
  {/* Big curved arc background */}
  <div className="gallery-arc" />

  {/* Toggle Buttons - centered and styled like screenshot */}
  <div className="toggle-bar">
    <div className="toggle-wrap">
      {["Photos", "Videos"].map((tab) => (
        <button
          key={tab}
          className={`toggle-btn ${galleryTab === tab ? "active" : ""}`}
          onClick={() => setGalleryTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  </div>

  {/* PHOTOS TAB - Mixed Circle + Rectangle Grid */}
  {galleryTab === "Photos" && (
    <div className="photos-grid" key="photos">
      {/* Top Row - Alternating Circle & Rectangle (exactly like your image) */}
      <div className="photo-item circle"><img src={galleryPhotos[0]} alt="" /></div>
      <div className="photo-item rect"><img src={galleryPhotos[1]} alt="" /></div>
      <div className="photo-item circle"><img src={galleryPhotos[2]} alt="" /></div>
      <div className="photo-item rect"><img src={galleryPhotos[3]} alt="" /></div>

      {/* Bottom Row - 4 Rectangles */}
      <div className="photo-item rect"><img src={galleryPhotos[4]} alt="" /></div>
      <div className="photo-item rect"><img src={galleryPhotos[5]} alt="" /></div>
      <div className="photo-item rect"><img src={galleryPhotos[6]} alt="" /></div>
      <div className="photo-item rect"><img src={galleryPhotos[7]} alt="" /></div>
    </div>
  )}

  {/* VIDEOS TAB - Keep your existing or update similarly */}
  {galleryTab === "Videos" && (
    <div className="videos-grid" key="videos">
      {galleryVideos.map((src, i) => (
        <div
          key={i}
          className="video-item"
          onClick={() => setLightboxImg(src)}
        >
          <img src={src} alt="" />
          {/* <div className="play-overlay">
            <div className="play-icon">▶</div>
          </div> */}
        </div>
      ))}
    </div>
  )}

  {/* Bottom progress dots */}
  <div className="gallery-dots">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className={`gdot ${i === 0 ? "active" : ""}`} />
    ))}
  </div>
</section>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-bg">
            <div
              className="lightbox-bg-img"
              style={{ backgroundImage: `url(${lightboxImg})` }}
            />
          </div>
          <div className="lightbox-sides">
            <div className="lightbox-side-img">
              <img src={lightboxImg} alt="" />
            </div>
            <div className="lightbox-side-img">
              <img src={lightboxImg} alt="" />
            </div>
          </div>
          <div className="lightbox-main" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImg} alt="" />
          </div>
          <button
            className="lightbox-close"
            onClick={() => setLightboxImg(null)}
          >
            ✕
          </button>
        </div>
      )}

      <MaggieParty />
      {/* <HeroSection /> */}

      {/* SECTION 4: TEAM */}
<section className="section team-section" data-idx="3">
  <div className="squad-arc" />
  
  <div className="team-title">Meet Our Starclinch Squads</div>

  <div className="squad-orbit" style={{ position: "relative", height: "520px" }}>
    
    {/* Side Circles - Left */}
    {[0, 1].map((pos) => {
      const offset = pos + 1;
      const idx = ((activeTeam - offset + teams.length) % teams.length);
      return (
        <div 
          key={`left-${pos}`} 
          className="squad-side left"
          style={{
            width: pos === 0 ? "140px" : "110px",
            height: pos === 0 ? "140px" : "110px",
            top: pos === 0 ? "140px" : "280px",
            left: "calc(50% - 280px)",
            borderRadius: "50%",
            overflow: "hidden",
            border: "4px solid rgba(255,255,255,0.15)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
          }}
        >
          <img src={teams[idx].img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      );
    })}

    {/* Side Circles - Right */}
    {[0, 1].map((pos) => {
      const offset = pos + 1;
      const idx = ((activeTeam + offset) % teams.length);
      return (
        <div 
          key={`right-${pos}`} 
          className="squad-side right"
          style={{
            width: pos === 0 ? "140px" : "110px",
            height: pos === 0 ? "140px" : "110px",
            top: pos === 0 ? "140px" : "280px",
            right: "calc(50% - 280px)",
            borderRadius: "50%",
            overflow: "hidden",
            border: "4px solid rgba(255,255,255,0.15)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
          }}
        >
          <img src={teams[idx].img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      );
    })}

    {/* Main Central Image */}
    <div className="squad-main" key={activeTeam}>
      <img 
        src={teams[activeTeam].img} 
        alt={teams[activeTeam].name} 
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>

    {/* Navigation Arrows */}
    <button
      className="squad-arrow left"
      onClick={() => setActiveTeam((p) => (p - 1 + teams.length) % teams.length)}
    >
      ←
    </button>

    <button
      className="squad-arrow right"
      onClick={() => setActiveTeam((p) => (p + 1) % teams.length)}
    >
      →
    </button>
  </div>

  {/* Content Below */}
  <div className="squad-content" key={activeTeam}>
    <div className="squad-badge">{teams[activeTeam].members} Members</div>
    <div className="squad-name">{teams[activeTeam].name}</div>
    <div className="squad-desc">{teams[activeTeam].desc}</div>
    <div className="squad-apply">
      Our design team is growing. Apply Now →
    </div>
  </div>
</section>

      {/* SECTION 3: RECENT SHOWS */}
      <section className="section artist-section" data-idx="2">
  {/* Diagonal Banners */}
  <div className="diag-strip top-left">
    <div className="diag-strip-inner">
      {Array(14).fill(null).map((_, i) => (
        <span key={i}>
          {i % 2 === 0 ? (
            <>
              <span className="star">★</span> HEADLIGHTS OF TODAY{" "}
            </>
          ) : (
            <> OF TODAY <span className="star">★</span> HEADLIGHTS </>
          )}
        </span>
      ))}
    </div>
  </div>

  <div className="diag-strip bottom-right">
    <div className="diag-strip-inner">
      {Array(14).fill(null).map((_, i) => (
        <span key={i}>
          {i % 2 === 0 ? (
            <>
              <span className="star">★</span> HEADLIGHTS OF TODAY{" "}
            </>
          ) : (
            <> OF TODAY <span className="star">★</span> HEADLIGHTS </>
          )}
        </span>
      ))}
    </div>
  </div>

  {/* Main Title */}
  <div className="artist-section-title">
    Recent shows made star-<br />studded via StarClinch
  </div>

  {/* Artist Row - New Layout */}
  <div className="artist-row" style={{ position: "relative", zIndex: 3 }}>
    {/* Left Arrow */}
    <button
      className="artist-nav-btn"
      onClick={() => {
        setSlideAnim(true);
        setTimeout(() => {
          setActiveArtist((p) => (p - 1 + artists.length) % artists.length);
          setSlideAnim(false);
        }, 80);
      }}
    >
      ←
    </button>

    {/* Image Container */}
    <div className="artist-img-wrap">
      <div
        className={`artist-img-arch ${slideAnim ? "slide-out" : "slide-in"}`}
        key={activeArtist}
        style={{
          width: "380px",
          height: "380px",
          borderRadiusTop: "50%",
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(255, 140, 60, 0.25)",
          border: "8px solid rgba(255,255,255,0.1)",
        }}
      >
        <img
          src={artists[activeArtist].img}
          alt={artists[activeArtist].name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>

    {/* Right Arrow */}
    <button
      className="artist-nav-btn"
      onClick={() => {
        setSlideAnim(true);
        setTimeout(() => {
          setActiveArtist((p) => (p + 1) % artists.length);
          setSlideAnim(false);
        }, 80);
      }}
    >
      →
    </button>

    {/* Text Content - Right Side */}
    <div className="artist-info" style={{ marginLeft: "60px", maxWidth: "420px" }}>
      <h2 style={{ fontSize: "2.1rem", lineHeight: 1.25, marginBottom: "20px" }}>
        <span style={{ color: "#fff", fontWeight: 700 }}>
          {artists[activeArtist].name}
        </span>
      </h2>

      <p style={{ fontSize: "1.05rem", color: "#aaa", lineHeight: 1.6, marginBottom: "12px" }}>
        for an event hosted by XYZ<br />
        performed at <span style={{ color: "#fff", fontWeight: 600 }}>{artists[activeArtist].location}</span>.
      </p>

      <div className="artist-date" style={{ color: "#777", fontSize: "0.95rem" }}>
        <span>📅</span> {artists[activeArtist].date}
      </div>
    </div>
  </div>
</section>

      

      {/* SECTION 5: ABOUT — Updated */}
<section className="section about-section" data-idx="4">
  <div className="about-blob left" />
  <div className="about-blob right" />

  <div className="about-card">
    {/* Handwritten line */}
    <div className="about-handwriting">
      we are the team of
      <svg viewBox="0 0 34 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 17 Q12 7 23 11 Q30 15 31 20" fill="none" stroke="#ff4d94" strokeWidth="2.8" strokeLinecap="round"/>
        <path d="M27 16 L32 20 L28 23" fill="none" stroke="#ff4d94" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>

    {/* Headline */}
    <div className="about-headline">
      20+ Talented Folks
    </div>

    {/* Description */}
    <div className="about-sub">
      From passion-driven dedication to impactful contribution,<br />
      we do it all here. We are growing and will be excited to hear from you!
    </div>

    {/* CTA Button - Pink rounded button */}
    <button className="about-cta">
      Join our team →
    </button>

    {/* Floating Pills */}
    <div className="pill fun">Fun</div>
    <div className="pill inclusive">Inclusive</div>

    {/* Bottom Tags - Curved & subtle */}
    <div className="bottom-tags">
      {arcWords.map((tag, i) => (
        <span key={i} className="bottom-tag">{tag}</span>
      ))}
    </div>
  </div>
</section>
    </>
  );
}
