import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Navigation, Phone, Signal } from "lucide-react";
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

const contactItems = [
  {
    label: "Dirección",
    value:
      "Vista al Mar II Mz m, Lt 15, al costado de la pollería Daniel, Nuevo Chimbote",
    icon: MapPin,
  },
  {
    label: "Teléfono",
    value: "+51 903 218 587",
    icon: Phone,
  },
  {
    label: "Estado",
    value: "Abierto en horario de atención",
    icon: Signal,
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
      style={{ position: "relative", zIndex: 2 }}
      className="contact-section readability-section readability-section--clean px-5 pb-14 pt-20 sm:px-6 lg:px-10 lg:pb-20 lg:pt-40"
    >
      <div
        ref={contentRef}
        className="readability-content"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "12px",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
              color: "#E0523F",
              marginBottom: "18px",
              textAlign: "center",
            }}
          >
            Visítanos
          </p>

          <h2
            className="contact-title mx-auto"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(38px, 7vw, 72px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "#F5F0EB",
              margin: "0 auto",
              textAlign: "center",
              width: "100%",
              display: "block",
            }}
          >
            Tu cambio empieza aquí.
          </h2>

          <p
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              fontSize: "clamp(20px, 4vw, 28px)",
              lineHeight: 1.28,
              color: "#C9BFB7",
              margin: "20px auto 0",
              maxWidth: "680px",
            }}
          >
            Estamos en Nuevo Chimbote con horarios amplios, asesoría cercana y
            una comunidad lista para acompañarte.
          </p>
        </div>

        <div className="contact-grid mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-10">
          <div className="business-card min-w-0 p-8 sm:p-10 lg:p-0 lg:pr-8">
            <div className="business-card__header mb-8">
              <div>
                <h3 className="business-card__title text-4xl mb-4">
                  God Force Gym
                </h3>
                <p
                  style={{
                    color: "#C9BFB7",
                    fontSize: "16px",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Tu destino para transformar tu cuerpo y mente
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-5">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="business-info-row">
                    <span
                      className="business-info-row__icon"
                      aria-hidden="true"
                    >
                      <Icon size={22} />
                    </span>
                    <div className="min-w-0">
                      <span className="business-info-row__label">
                        {item.label}
                      </span>
                      <p className="business-info-row__value">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="business-hours mt-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="business-hours__icon" aria-hidden="true">
                  <Clock size={22} />
                </span>
                <div>
                  <span className="business-card__eyebrow">Horario</span>
                  <h3 className="business-hours__title">Atención semanal</h3>
                </div>
              </div>

              <div className="grid gap-3">
                {schedule.map((item) => (
                  <div
                    key={item.day}
                    className="schedule-row business-hours__row grid grid-cols-1 gap-2 sm:grid-cols-[minmax(150px,0.85fr)_minmax(0,1.45fr)] sm:gap-4"
                  >
                    <span
                      className={
                        item.highlight
                          ? "business-hours__day business-hours__day--open"
                          : "business-hours__day business-hours__day--closed"
                      }
                    >
                      {item.day}
                    </span>
                    <span className="business-hours__time">
                      {item.hours.join(" / ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="map-social-panel min-w-0 p-8 sm:p-10 lg:sticky lg:top-24 lg:p-0 lg:pl-8">
            <div className="pb-6">
              <h3
                className="text-3xl mb-3"
                style={{
                  color: "#F5F0EB",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                }}
              >
                Encuéntranos
              </h3>
              <p
                className="map-social-panel__copy"
                style={{ color: "#C9BFB7", fontSize: "15px" }}
              >
                Ubicación en Nuevo Chimbote con fácil acceso desde cualquier
                parte de la ciudad.
              </p>
            </div>

            <div
              className="contact-map mb-6"
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                height: "300px",
                marginBottom: "24px",
              }}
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

            <div className="social-under-map">
              <div>
                <span className="business-card__eyebrow">Redes sociales</span>
                <p className="social-under-map__copy">
                  Escríbenos o revisa nuestras novedades.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="social-under-map__link"
                  >
                    {link.renderIcon({ width: 20, height: 20 })}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=GIMNASIO%20GOD%20FORCE%20GYM%20Nuevo%20Chimbote"
              target="_blank"
              rel="noopener noreferrer"
              className="map-social-panel__directions"
            >
              <Navigation size={18} />
              Abrir indicaciones en Google Maps
            </a>
          </div>
        </div>

        <div className="contact-footer max-md:mt-12 max-md:flex-col max-md:gap-3 max-md:pt-6 max-md:text-center">
          <span>© 2026 God Force Gym</span>
          <span>Política de Privacidad · Términos</span>
          <span>
            Diseñado por{" "}
            <a
              href="https://github.com/shondeveloper"
              target="_blank"
              rel="noopener noreferrer"
            >
              shondeveloper
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
