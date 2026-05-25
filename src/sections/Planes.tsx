import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "BÁSICO",
    price: "S/ 99",
    period: "/mes",
    whatsappMessage:
      "Hola, quisiera más información sobre el Plan Básico de God Force Gym.",
    features: [
      "Acceso libre a sala de musculación",
      "Horario limitado (6am–2pm)",
      "1 clase grupal por semana",
      "Locker compartido",
    ],
    highlighted: false,
  },
  {
    name: "PRO",
    price: "S/ 199",
    period: "/mes",
    whatsappMessage:
      "Hola, estoy interesado/a en el Plan Pro de God Force Gym. Quisiera más información para inscribirme.",
    features: [
      "Acceso ilimitado 24/7",
      "Todas las clases grupales",
      "Entrenamiento personal (2x/mes)",
      "Locker privado",
      "App de seguimiento",
    ],
    highlighted: true,
  },
  {
    name: "ELITE",
    price: "S/ 349",
    period: "/mes",
    whatsappMessage:
      "Hola, estoy interesado/a en el Plan Elite de God Force Gym. Quisiera más información sobre beneficios e inscripción.",
    features: [
      "Todo el plan PRO",
      "Entrenador personal dedicado",
      "Plan nutricional mensual",
      "Acceso a área VIP",
      "Spa & recuperación post-entreno",
    ],
    highlighted: false,
  },
];

const whatsappNumber = "51903218587";

const buildWhatsappUrl = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export default function Planes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.4)",
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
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
      id="planes"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 2,
      }}
      className="readability-section readability-section--solid px-5 py-20 sm:px-6 lg:px-10 lg:py-40"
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
          Planes de Entrenamiento
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              style={{
                background: plan.highlighted
                  ? "radial-gradient(circle at 50% 0%, rgba(224,82,63,0.38), transparent 34%), linear-gradient(180deg, rgba(55, 24, 18, 1), rgba(14, 10, 9, 1))"
                  : "linear-gradient(180deg, rgba(17, 14, 13, 0.98), rgba(10, 9, 8, 0.96))",
                backdropFilter: "blur(10px)",
                border: plan.highlighted
                  ? "1.5px solid #E0523F"
                  : "1px solid rgba(255, 255, 255, 0.18)",
                borderRadius: "8px",
                position: "relative",
                boxShadow: plan.highlighted
                  ? "0 0 0 1px rgba(224,82,63,0.22), 0 34px 100px rgba(224, 82, 63, 0.24), 0 28px 90px rgba(0, 0, 0, 0.52)"
                  : "0 24px 80px rgba(0, 0, 0, 0.38)",
              }}
              className={
                plan.highlighted
                  ? "plan-card plan-card--pro flex h-full w-full flex-col p-6 sm:p-7 lg:p-10 xl:p-12"
                  : "plan-card flex h-full w-full flex-col p-6 sm:p-7 lg:p-10 xl:p-12"
              }
            >
              {plan.highlighted && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      top: "-12px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#E0523F",
                      color: "#0A0908",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "10px",
                      fontWeight: 700,
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.08em",
                      padding: "5px 18px",
                      borderRadius: "100px",
                      whiteSpace: "nowrap",
                      boxShadow: "0 12px 30px rgba(224,82,63,0.35)",
                    }}
                  >
                    MÁS POPULAR
                  </div>
                  <div className="plan-pro-pulse" aria-hidden="true" />
                </>
              )}

              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.08em",
                  color: "#C9BFB7",
                  marginBottom: "16px",
                }}
              >
                {plan.name}
              </p>

              <div
                style={{ display: "flex", alignItems: "baseline", gap: "4px" }}
              >
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 400,
                    fontSize: "clamp(40px, 12vw, 48px)",
                    lineHeight: 1,
                    color: "#F5F0EB",
                  }}
                >
                  {plan.price}
                </span>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#C9BFB7",
                  }}
                >
                  {plan.period}
                </span>
              </div>

              <div
                style={{
                  height: "1px",
                  background: "rgba(255, 255, 255, 0.12)",
                  margin: "32px 0",
                }}
              />

              <ul
                style={{ listStyle: "none", padding: 0, margin: 0 }}
                className="flex-1"
              >
                {plan.features.map((feature, j) => (
                  <li
                    key={j}
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: 1.45,
                      color: "#F5F0EB",
                      marginBottom: "12px",
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "999px",
                        background: "linear-gradient(135deg, #E0523F, #F5A091)",
                        boxShadow: "0 0 14px rgba(224, 82, 63, 0.35)",
                        flexShrink: 0,
                        marginRight: "10px",
                        marginTop: "8px",
                      }}
                    ></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsappUrl(plan.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Solicitar información por WhatsApp sobre el Plan ${plan.name.toLowerCase()}`}
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: "32px",
                  border: "1px solid rgba(255,255,255,0.34)",
                  borderRadius: "100px",
                  padding: "14px 16px",
                  fontSize: "14px",
                  textTransform: "uppercase" as const,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  color: "#F5F0EB",
                  background: plan.highlighted
                    ? "linear-gradient(135deg, #E0523F, #F47B62)"
                    : "rgba(255,255,255,0.05)",
                  cursor: "none",
                  transition: "all 0.3s ease",
                  textAlign: "center",
                  textDecoration: "none",
                  boxShadow: plan.highlighted
                    ? "0 16px 42px rgba(224,82,63,0.28)"
                    : "none",
                }}
                className={
                  plan.highlighted
                    ? "plan-cta plan-cta--pro min-h-12"
                    : "plan-cta min-h-12"
                }
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "#E0523F";
                  el.style.color = plan.highlighted ? "#0A0908" : "#E0523F";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.34)";
                  el.style.color = "#F5F0EB";
                }}
              >
                Elegir Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
