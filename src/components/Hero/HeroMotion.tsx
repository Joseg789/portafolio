import { Suspense, useSyncExternalStore } from "react";
import { ParticlesBackground } from "../ParticlesBackground";
import { useInView } from "../../hooks/useInView";
import Orbit from "./Orbit";

const preference = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function HeroMotion() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(preference).matches,
    () => true,
  );
  const [ref, visible] = useInView();

  return (
    <div ref={ref} className="hero__art" data-moving={visible && !reduced}>
      {!reduced && (
        <Suspense fallback={null}>
          <ParticlesBackground />
        </Suspense>
      )}
      <Orbit />
    </div>
  );
}
