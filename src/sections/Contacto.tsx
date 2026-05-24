import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Phone } from "lucide-react";
import { socialLinks } from "../lib/socialLinks";

gsap.registerPlugin(ScrollTrigger);

const schedule = [
  {
    day: "Lunes a viernes",
    hours: ["6:30 a.m. – 1:00 p.m.", "3:00 p.m. – 10:00 p.m."],
    highlight: true,
  },
  {
    day: "Sábado",
    hours: ["7:00 a.m. – 1:00 p.m.", "3:00 p.m. – 10:00 p.m."],
    highlight: true,
  },
  {
    day: "Domingo",
    hours: ["Cerrado"],
    highlight: false,
  },
];

export default function Contacto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="contacto"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 2,
      }}
      className="contact-section readability-section readability-section--clean px-5 pb-14 pt-20 sm:px-6 lg:px-10 lg:pb-20 lg:pt-40"
    >
      <div
        ref={contentRef}
        className="readability-content"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            fontSize: "12px",
            textTransform: "uppercase" as const,
            letterSpacing: "0.08em",
            color: "#8A7E76",
            marginBottom: "48px",
            textAlign: "center",
          }}
        >
          Visítanos
        </p>

        <div
          style={{
            display: "grid",
            gap: "48px",
          }}
          className="contact-grid grid-cols-1 max-md:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]"
        >
          {/* Left column */}
          <div className="contact-info min-w-0">
            <h2
              className="contact-title"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(36px, 4vw, 56px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: "#F5F0EB",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>Tu Cambio</span>
              <span style={{ display: "block" }}>Empieza Aquí.</span>
            </h2>

            <div className="contact-details" style={{ marginTop: "40px" }}>
              <div
                className="contact-detail-row"
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  marginBottom: "20px",
                }}
              >
                <MapPin
                  size={22}
                  color="#E0523F"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: 1.5,
                    color: "#C9BFB7",
                    margin: 0,
                    overflowWrap: "break-word",
                  }}
                >
                  Vista al Mar II Mz m, Lt 15, al costado de la pollería Daniel,
                  Nuevo Chimbote
                </p>
              </div>

              <div
                className="contact-detail-row"
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  marginBottom: "32px",
                }}
              >
                <Phone size={22} color="#E0523F" />
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: "18px",
                    color: "#F5F0EB",
                    margin: 0,
                  }}
                >
                  +51 903 218 587
                </p>
              </div>

              <div
                className="contact-schedule-card"
                style={{
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "20px",
                  background:
                    "linear-gradient(135deg, rgba(35,22,18,0.96), rgba(12,10,9,0.94))",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.36)",
                  padding: "24px",
                  width: "100%",
                  maxWidth: "680px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  <Clock size={22} color="#E0523F" />
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: "22px",
                      color: "#F5F0EB",
                      margin: 0,
                    }}
                  >
                    Nuestros horarios
                  </h3>
                </div>

                <div style={{ display: "grid", gap: "12px" }}>
                  {schedule.map((item) => (
                    <div
                      key={item.day}
                      style={{
                        display: "grid",
                        alignItems: "center",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "14px",
                        padding: "14px 16px",
                        background: item.highlight
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(224,82,63,0.14)",
                      }}
                      className="schedule-row grid-cols-1 gap-2 sm:grid-cols-[minmax(150px,0.85fr)_minmax(0,1.45fr)] sm:gap-4"
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          justifyContent: "center",
                          borderRadius: "999px",
                          background: item.highlight
                            ? "#E0523F"
                            : "rgba(255,255,255,0.08)",
                          color: item.highlight ? "#0A0908" : "#F5F0EB",
                          padding: "8px 12px",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "13px",
                          textTransform: "uppercase" as const,
                          letterSpacing: "0.08em",
                        }}
                        className="w-full sm:w-auto"
                      >
                        {item.day}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontWeight: 400,
                          fontSize: "14px",
                          lineHeight: 1.5,
                          color: "#F5F0EB",
                          overflowWrap: "break-word",
                        }}
                        className="block min-w-0"
                      >
                        {item.hours.join(" / ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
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
                    border: "1px solid rgba(255,255,255,0.22)",
                    borderRadius: "8px",
                    background: "rgba(10,9,8,0.82)",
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
          </div>

          {/* Right column - Map */}
          <div
            style={{
              aspectRatio: "16/9",
              minHeight: "240px",
              background: "rgba(10,9,8,0.9)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
            className="contact-map max-sm:min-h-[220px] lg:sticky lg:top-24"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15623.697839634038!2d-78.5031786!3d-9.1227964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ab8501c864eefb%3A0x7a33b71431a3571e!2sGIMNASIO%20%22GOD%20FORCE%20GYM%22!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(100%) invert(92%) contrast(83%)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación God Force Gym"
            />
          </div>
        </div>

        {/* Footer bar */}
        <div
          style={{
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
          className="max-md:mt-12 max-md:flex-col max-md:gap-3 max-md:pt-6 max-md:text-center"
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontWeight: 400,
              fontSize: "13px",
              color: "#8A7E76",
            }}
          >
            © 2026 God Force Gym
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 400,
              fontSize: "13px",
              color: "#8A7E76",
            }}
          >
            Política de Privacidad · Términos
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontWeight: 400,
              fontSize: "13px",
              color: "#8A7E76",
            }}
          >
            Diseñado por{" "}
            <a
              href="https://github.com/shondeveloper"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#E0523F", textDecoration: "none" }}
            >
              shondeveloper
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
