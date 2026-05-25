import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Lilian Rebeca Barrios Aguiar",
    initials: "LB",
    avatarSrc: "/images/Lilian.png",
    date: "hace 1 año",
    text: "Excelente atención, 100% recomendado, Con una excelente entrenadora.",
  },
  {
    name: "Tania Alba",
    initials: "TA",
    avatarSrc: "/images/Tania.png",
    date: "hace 6 meses",
    text: "Super recomendado",
  },
  {
    name: "Llorela Vásquez Julian",
    initials: "LV",
    avatarSrc: "/images/Llorela.png",
    date: "hace 1 año",
    text: "100% recomendado, muy buena la enseñanza, la instructora bien capacitada, lo mejor 👍👌",
  },
  {
    name: "Carlos Juan Mendoza Centurión",
    initials: "CM",
    avatarSrc: "/images/Carlos.png",
    date: "hace 1 año",
    text: "Calificación de 5 estrellas en Google Maps.",
  },
  {
    name: "ELI PALACIOS",
    initials: "EP",
    avatarSrc: "/images/Eli.png",
    date: "hace 1 año",
    text: "Calificación de 5 estrellas en Google Maps.",
  },
  {
    name: "leonardo ayllon",
    initials: "LA",
    avatarSrc: "/images/Leonardo.png",
    date: "hace 1 año",
    text: "Calificación de 5 estrellas en Google Maps.",
  },
  {
    name: "Carolina patricia Alejos aguirre",
    initials: "CA",
    avatarSrc: "/images/Carolina.png",
    date: "hace 1 año",
    text: "Calificación de 5 estrellas en Google Maps.",
  },
];

function ReviewAvatar({
  name,
  initials,
  avatarSrc,
}: {
  name: string;
  initials: string;
  avatarSrc: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="review-card__avatar" aria-hidden={imageFailed}>
      {imageFailed ? (
        <span>{initials}</span>
      ) : (
        <img
          src={avatarSrc}
          alt={`Foto de perfil de ${name}`}
          width={58}
          height={58}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

export default function Coaches() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeReview, setActiveReview] = useState(0);
  const activeItem = reviews[activeReview];
  const marqueeReviews = useMemo(() => [...reviews, ...reviews], []);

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
      style={{ position: "relative", zIndex: 2 }}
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
            maxWidth: "660px",
            margin: "24px auto 48px",
            textAlign: "center",
          }}
        >
          Opiniones reales de Google Maps de personas que ya recomiendan God
          Force Gym en Nuevo Chimbote.
        </p>

        <div className="review-feature-grid">
          <article className="review-card review-card--featured">
            <div className="review-card__topline">
              <div className="review-card__person">
                <ReviewAvatar
                  name={activeItem.name}
                  initials={activeItem.initials}
                  avatarSrc={activeItem.avatarSrc}
                />
                <div className="min-w-0">
                  <h3 className="review-card__name">{activeItem.name}</h3>
                  <p className="review-card__meta">
                    1 opinión · {activeItem.date}
                  </p>
                </div>
              </div>

              <span className="review-card__verified">Google Maps</span>
            </div>

            <div className="review-card__stars" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={20}
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </div>

            <Quote className="review-card__quote-icon" size={34} />
            <p className="review-card__text">“{activeItem.text}”</p>

            <div className="review-controls" aria-label="Controles de reseñas">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Ver reseña anterior"
                className="review-controls__button"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="review-controls__dots">
                {reviews.map((review, index) => (
                  <button
                    key={review.name}
                    type="button"
                    onClick={() => setActiveReview(index)}
                    aria-label={`Ver reseña de ${review.name}`}
                    aria-current={index === activeReview ? "true" : undefined}
                    className={
                      index === activeReview
                        ? "review-controls__dot review-controls__dot--active"
                        : "review-controls__dot"
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Ver siguiente reseña"
                className="review-controls__button"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </article>

          <div className="review-summary-card">
            <span className="review-summary-card__label">
              Promedio mostrado
            </span>
            <strong>5.0</strong>
            <div className="review-card__stars" aria-label="5 de 5 estrellas">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </div>
            <p>
              7 reseñas reales seleccionadas, con fotos disponibles en el
              proyecto.
            </p>
          </div>
        </div>

        <div
          className="reviews-marquee"
          aria-label="Carrusel automático de reseñas reales"
        >
          <div className="reviews-marquee__track">
            {marqueeReviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="review-card review-card--compact"
                tabIndex={0}
              >
                <div className="review-card__person">
                  <ReviewAvatar
                    name={review.name}
                    initials={review.initials}
                    avatarSrc={review.avatarSrc}
                  />
                  <div className="min-w-0">
                    <h3 className="review-card__name">{review.name}</h3>
                    <p className="review-card__meta">
                      1 opinión · {review.date}
                    </p>
                  </div>
                </div>

                <div
                  className="review-card__stars"
                  aria-label="5 de 5 estrellas"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={17}
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </div>

                <p className="review-card__text review-card__text--compact">
                  “{review.text}”
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* No se implementa sincronización automática con Google Maps: desde un frontend estático requeriría Places API/API key expuesta o un backend seguro con restricciones. */}
      </div>
    </section>
  );
}
