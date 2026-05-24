import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M8 12h16M8 20h16M12 8v16M20 8v16"
          stroke="#E0523F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    name: "Musculación",
    videoSrc: "/videos/video5.mp4",
    description:
      "Sala completa con peso libre, máquinas de última generación y zonas de entrenamiento funcional.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M4 16c2-6 6-10 12-10s10 4 12 10c-2 6-6 10-12 10S6 22 4 16z"
          stroke="#E0523F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8 16h16"
          stroke="#E0523F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    name: "Cardio & HIIT",
    videoSrc: "/videos/video2.mp4",
    description:
      "Bicicletas, elípticas, cintas de correr y clases grupales de alta intensidad.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="#E0523F" strokeWidth="1.5" />
        <path
          d="M16 6v6l4 2"
          stroke="#E0523F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    name: "Entrenamiento funcional",
    videoSrc: "/videos/video1.mp4",
    description:
      "Rutinas dinámicas para ganar fuerza, movilidad, resistencia y control corporal.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="10" r="4" stroke="#E0523F" strokeWidth="1.5" />
        <path
          d="M16 14v8M12 22l4-4 4 4"
          stroke="#E0523F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    name: "Asesoría personalizada",
    videoSrc: "/videos/video4.mp4",
    description:
      "Acompañamiento cercano para entrenar con objetivos claros, técnica segura y avance constante.",
  },
];

export default function Servicios() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      id="servicios"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 2,
      }}
      className="readability-section readability-section--soft px-5 py-20 sm:px-6 lg:px-10 lg:py-40"
    >
      <div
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
          Nuestros Servicios
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              style={{
                position: "relative",
                overflow: "hidden",
                background:
                  "radial-gradient(circle at 20% 10%, rgba(224,82,63,0.22), transparent 34%), linear-gradient(180deg, rgba(14, 12, 11, 0.95), rgba(10, 9, 8, 0.9))",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                borderRadius: "8px",
                boxShadow: "0 22px 70px rgba(0, 0, 0, 0.34)",
              }}
              className="service-card min-h-[250px] w-full p-6 sm:min-h-[300px] sm:p-7 lg:min-h-[280px] lg:p-12"
            >
              {service.videoSrc ? (
                <video
                  aria-hidden="true"
                  className="service-card__video"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  autoPlay
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                >
                  <source src={service.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <div className="service-card__fallback" aria-hidden="true" />
              )}
              <div className="service-card__overlay" aria-hidden="true" />
              <div className="relative z-[1] min-w-0">
                <div className="mb-5 sm:mb-6">{service.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(24px, 6.5vw, 28px)",
                    lineHeight: 1.12,
                    color: "#F5F0EB",
                    marginBottom: "12px",
                    overflowWrap: "normal",
                    wordBreak: "normal",
                  }}
                >
                  {service.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(15px, 4vw, 16px)",
                    lineHeight: 1.6,
                    color: "#C9BFB7",
                    overflowWrap: "break-word",
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
