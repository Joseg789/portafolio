import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

const options: ISourceOptions = {
  fullScreen: { enable: false },
  fpsLimit: 30,
  pauseOnBlur: true,
  detectRetina: false,
  particles: {
    color: { value: ["#63eeea", "#73c7ff", "#ab96ff"] },
    number: { value: 95, density: { enable: true, width: 1280, height: 800 } },
    opacity: { value: { min: 0.24, max: 0.64 } },
    size: { value: { min: 0.8, max: 1.8 } },
    links: { enable: false },
    move: {
      enable: true,
      speed: 0.65,
      outModes: { default: "out" },
      path: {
        enable: true,
        delay: { value: 0.02 },
        generator: "polygonPathGenerator",
        options: { sides: 6, turnSteps: 30, angle: 30 },
      },
    },
  },
};

export default function ParticlesBackground() {
  return (
    <div className="particles" aria-hidden="true">
      <Particles id="tsparticles" options={options} />
    </div>
  );
}
