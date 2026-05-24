import { useEffect } from "react";
import Lenis from "lenis";
import DitherEffect from "./sections/DitherEffect";
import CustomCursor from "./sections/CustomCursor";
import Navigation from "./sections/Navigation";
import Hero from "./sections/Hero";
import Servicios from "./sections/Servicios";
import Planes from "./sections/Planes";
import Coaches from "./sections/Coaches";
import Contacto from "./sections/Contacto";

function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1.4,
    });

    let frameId = 0;
    let isRunning = false;

    function raf(time: number) {
      if (document.visibilityState !== "visible") {
        isRunning = false;
        return;
      }

      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    const start = () => {
      if (isRunning || document.visibilityState !== "visible") return;
      isRunning = true;
      frameId = requestAnimationFrame(raf);
    };

    const stop = () => {
      isRunning = false;
      cancelAnimationFrame(frameId);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        start();
      } else {
        stop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <DitherEffect />
      <CustomCursor />
      <Navigation />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <Servicios />
        <Planes />
        <Coaches />
        <Contacto />
      </div>
    </>
  );
}

export default App;
