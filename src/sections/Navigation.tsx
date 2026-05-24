import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "inicio", label: "inicio" },
  { id: "servicios", label: "servicios" },
  { id: "planes", label: "planes" },
  { id: "coaches", label: "reseñas" },
  { id: "contacto", label: "contacto" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionElements.indexOf(entry.target as HTMLElement);
            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      { threshold: 0.3 },
    );

    sectionElements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const scrollToSection = (index: number) => {
    const el = document.getElementById(sections[index].id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const scrollToAgendar = () => {
    const el = document.getElementById("planes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
      className="site-navigation h-[60px] px-10 max-md:h-16 max-md:px-5"
    >
      {/* Left - Brand */}
      <button
        type="button"
        onClick={() => scrollToSection(0)}
        aria-label="Ir al inicio de God Force Gym"
        className="-ml-2 min-h-11 min-w-11 max-w-[72vw] truncate whitespace-nowrap rounded-full px-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0523F]"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 500,
          fontSize: "14px",
          textTransform: "uppercase" as const,
          letterSpacing: "0.08em",
          color: "#F5F0EB",
          background: "transparent",
          border: "none",
          cursor: "none",
        }}
      >
        GOD FORCE GYM
      </button>

      {/* Center - Dot indicators (desktop) */}
      <div className="hidden md:flex items-center" style={{ gap: "12px" }}>
        {sections.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToSection(i)}
            aria-label={`Ir a sección ${sections[i].label}`}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              border: "none",
              padding: 0,
              cursor: "none",
              transition: "background-color 0.3s ease",
              backgroundColor:
                i === activeSection ? "#E0523F" : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="min-h-11 min-w-11 shrink-0 md:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{
          background: "none",
          border: "none",
          color: "#F5F0EB",
          fontSize: "20px",
          cursor: "none",
        }}
        aria-label="Menu"
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </button>

      {/* Right - CTA */}
      <button
        onClick={scrollToAgendar}
        className="hidden md:block"
        style={{
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "100px",
          padding: "6px 20px",
          fontSize: "12px",
          textTransform: "uppercase" as const,
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 500,
          letterSpacing: "0.08em",
          color: "#F5F0EB",
          background: "transparent",
          cursor: "none",
          transition: "background 0.3s ease",
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLElement).style.background = "rgba(255,255,255,0.06)";
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLElement).style.background = "transparent";
        }}
      >
        Agendar
      </button>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden"
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            width: "100%",
            background: "rgba(10, 9, 8, 0.95)",
            backdropFilter: "blur(14px)",
            padding: "20px",
            zIndex: 99,
          }}
        >
          {sections.map((section, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(i)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "12px 0",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "14px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.08em",
                color: i === activeSection ? "#E0523F" : "#F5F0EB",
                background: "none",
                border: "none",
                cursor: "none",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              {section.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
