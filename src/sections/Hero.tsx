import { useEffect, useRef } from "react";
import gsap from "gsap";
import { socialLinks } from "../lib/socialLinks";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const elements = contentRef.current.querySelectorAll(".hero-anim");
    gsap.fromTo(
      elements,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.3,
      },
    );
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      style={{
        position: "relative",
        zIndex: 1,
      }}
      className="hero-section px-5 sm:px-6 lg:px-0"
    >
      <div
        ref={contentRef}
        style={{
          width: "min(52%, 680px)",
          paddingLeft: "clamp(24px, 4vw, 72px)",
          paddingRight: "20px",
        }}
        className="hero-content max-xl:w-[58%] max-lg:w-[68%] max-md:w-full max-md:px-0 max-md:text-center max-md:items-center max-md:flex max-md:flex-col"
      >
        <h1
          className="hero-anim hero-title"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 400,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            color: "#F5F0EB",
            textShadow: "0 2px 30px rgba(0,0,0,0.6)",
            margin: 0,
          }}
        >
          <span style={{ display: "block" }}>Transforma Tu</span>
          <span style={{ display: "block", fontWeight: 700 }}>
            Cuerpo y Mente.
          </span>
        </h1>

        <p
          className="hero-anim hero-copy"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            lineHeight: 1.3,
            color: "#C9BFB7",
            maxWidth: "420px",
            marginTop: "24px",
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          Entrena con nosotros y conviértete en tu mejor versión.
          Disciplina, energía y resultados reales.
        </p>

        <a
          href="#planes"
          className="hero-anim min-h-12"
          style={{
            display: "inline-block",
            marginTop: "32px",
            border: "1px solid #E0523F",
            borderRadius: "100px",
            padding: "15px 32px",
            fontSize: "14px",
            textTransform: "uppercase" as const,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            color: "#E0523F",
            textDecoration: "none",
            cursor: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = "#E0523F";
            el.style.color = "#0A0908";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = "transparent";
            el.style.color = "#E0523F";
          }}
        >
          Empieza Hoy
        </a>

        {/* Social brand buttons */}
        <div
          className="hero-anim hero-social-links max-md:justify-center"
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "40px",
          }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "8px",
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
                color: "#F5F0EB",
                textDecoration: "none",
                fontSize: "18px",
                cursor: "none",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(224,82,63,0.15)";
                el.style.borderColor = "#E0523F";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(255,255,255,0.06)";
                el.style.borderColor = "rgba(255,255,255,0.15)";
              }}
            >
              {link.renderIcon({ width: 20, height: 20 })}
            </a>
          ))}
        </div>
        <div className="hero-mobile-dither-zone" aria-hidden="true" />
      </div>
    </section>
  );
}
