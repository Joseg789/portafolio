import { lazy } from "react";

export const ParticlesBackground = lazy(async () => {
  const [background, { initParticlesEngine }, { loadSlim }, { loadPolygonPath }] =
    await Promise.all([
      import("./ParticlesBackground"),
      import("@tsparticles/react"),
      import("@tsparticles/slim"),
      import("@tsparticles/path-polygon"),
    ]);

  await initParticlesEngine(async (engine) => {
    await loadSlim(engine);
    await loadPolygonPath(engine);
  });

  return background;
});
