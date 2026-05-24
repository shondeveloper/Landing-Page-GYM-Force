import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Lilian Rebeca Barrios Aguiar",
    initials: "LR",
    date: "Hace un año",
    text: "Excelente atención, 100% recomendado, Con una excelente entrenadora.",
  },
  {
    name: "Llorela Vásquez Julian",
    initials: "LV",
    date: "Hace dos meses",
    text: "100% recomendado, muy buena la enseñanza, la instructora bien capacitada, lo mejor 💪👌...",
  },
  {
    name: "Tania Alba",
    initials: "TA",
    date: "Hace 6 meses",
    text: "Super recomendado",
  },
];

export default function Coaches() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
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

  const goToPrevious = () => {
    setActiveReview((current) =>
      current === 0 ? reviews.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActiveReview((current) =>
      current === reviews.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section
      id="coaches"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 2,
      }}
      className="readability-section readability-section--soft px-5 py-20 sm:px-6 lg:px-10 lg:py-40"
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
            color: "#E0523F",
            marginBottom: "16px",
            textAlign: "center",
          }}
        >
          Reseñas reales
        </p>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(36px, 5vw, 72px)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: "#F5F0EB",
            margin: 0,
            textAlign: "center",
          }}
        >
          La comunidad habla por nosotros.
        </h2>

        <p
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            fontSize: "22px",
            lineHeight: 1.3,
            color: "#C9BFB7",
            maxWidth: "620px",
            margin: "24px auto 56px",
            textAlign: "center",
          }}
        >
          Opiniones de alumnas que ya entrenan con God Force Gym en Nuevo
          Chimbote.
        </p>

        <div
          style={{
            position: "relative",
            overflow: "hidden",
          }}
          className="-mx-1 sm:mx-0"
        >
          <div
            style={{
              display: "flex",
              transform: `translateX(-${activeReview * 100}%)`,
              transition: "transform 0.45s ease",
            }}
          >
            {reviews.map((review) => (
              <article
                key={review.name}
                style={{
                  minWidth: "100%",
                  padding: "0 4px",
                }}
              >
                <div
                  style={{
                    maxWidth: "760px",
                    margin: "0 auto",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "24px",
                    background:
                      "linear-gradient(135deg, rgba(13,11,10,0.97), rgba(34,20,16,0.95))",
                    backdropFilter: "blur(16px)",
                    boxShadow: "0 28px 90px rgba(0,0,0,0.46)",
                  }}
                  className="min-h-[300px] p-5 sm:p-8 lg:min-h-[320px] lg:p-10"
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "24px",
                      alignItems: "flex-start",
                    }}
                    className="max-sm:flex-col max-sm:gap-4"
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "16px",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "#E0523F",
                          color: "#0A0908",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        {review.initials}
                      </div>
                      <div>
                        <h3
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 600,
                            fontSize: "clamp(17px, 5vw, 20px)",
                            lineHeight: 1.2,
                            color: "#F5F0EB",
                            margin: 0,
                            overflowWrap: "break-word",
                          }}
                        >
                          {review.name}
                        </h3>
                        <p
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "12px",
                            color: "#C9BFB7",
                            marginTop: "4px",
                          }}
                        >
                          1 opinión · {review.date}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        border: "1px solid rgba(224,82,63,0.35)",
                        borderRadius: "999px",
                        background: "rgba(224,82,63,0.12)",
                        padding: "8px 12px",
                        color: "#F5F0EB",
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                      }}
                      className="max-sm:self-start"
                    >
                      Reseña verificada
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "4px",
                      marginTop: "28px",
                      color: "#F7B731",
                    }}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={20}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <Quote
                    size={36}
                    color="#E0523F"
                    style={{ marginTop: "22px", opacity: 0.9 }}
                  />

                  <p
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 400,
                      fontSize: "clamp(20px, 6vw, 34px)",
                      lineHeight: 1.25,
                      color: "#F5F0EB",
                      margin: "16px 0 0",
                    }}
                  >
                    “{review.text}”
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              marginTop: "24px",
            }}
          >
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Ver reseña anterior"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(10,9,8,0.82)",
                color: "#F5F0EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "none",
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <div style={{ display: "flex", gap: "8px" }}>
              {reviews.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  onClick={() => setActiveReview(index)}
                  aria-label={`Ver reseña de ${review.name}`}
                  style={{
                    width: index === activeReview ? "28px" : "8px",
                    height: "8px",
                    borderRadius: "999px",
                    border: "none",
                    background:
                      index === activeReview
                        ? "#E0523F"
                        : "rgba(255,255,255,0.25)",
                    transition: "all 0.3s ease",
                    cursor: "none",
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Ver siguiente reseña"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(10,9,8,0.82)",
                color: "#F5F0EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "none",
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
