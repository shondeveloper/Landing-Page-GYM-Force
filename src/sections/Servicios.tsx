import { useEffect, useMemo, useRef } from "react";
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
    name: "Musculación & Box",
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
    name: "Cardio & Baile",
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
  const servicesMarquee = useMemo(() => [...services, ...services], []);

  useEffect(() => {
    return undefined;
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
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            paddingLeft: "var(--px-5)",
            paddingRight: "var(--px-5)",
          }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "12px",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
              color: "#E0523F",
              marginBottom: "48px",
              textAlign: "center",
            }}
          >
            Nuestros Servicios
          </p>
        </div>

        <div
          className="services-carousel"
          aria-label="Carrusel automático de servicios"
        >
          <div className="services-carousel__track">
            {servicesMarquee.map((service, i) => (
              <article key={`${service.name}-${i}`} className="service-card-item">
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
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.25,
                    zIndex: 0,
                  }}
                >
                  <source src={service.videoSrc} type="video/mp4" />
                </video>
              ) : null}
              <div
                className="service-card__overlay"
                aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(0,0,0,0.14) 0%, transparent 52%, rgba(0,0,0,0.18) 100%)",
                    zIndex: 0,
                  }}
                />
              <div className="relative z-[1] h-full flex flex-col justify-between min-w-0">
                <div className="flex items-start gap-3">
                  <div
                    style={{
                      padding: "8px",
                      borderRadius: "8px",
                      background: "rgba(224, 82, 63, 0.2)",
                      width: "fit-content",
                      flexShrink: 0,
                      transition: "all 0.3s ease",
                    }}
                  >
                    {service.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600,
                      fontSize: "clamp(16px, 4vw, 20px)",
                      lineHeight: 1.2,
                      color: "#F5F0EB",
                      overflowWrap: "normal",
                      wordBreak: "normal",
                      textAlign: "left",
                    }}
                  >
                    {service.name}
                  </h3>
                </div>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 400,
                    fontSize: "13px",
                    lineHeight: 1.5,
                    color: "#C9BFB7",
                    overflowWrap: "break-word",
                    marginTop: "auto",
                  }}
                >
                  {service.description}
                </p>
              </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
