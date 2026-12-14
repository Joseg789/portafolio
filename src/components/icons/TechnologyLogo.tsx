import { technologyLogos, type Technology } from "../../data/technologyLogos";
import "./TechnologyLogo.css";

interface TechnologyLogoProps {
  name: Technology;
  showName?: boolean;
}

export default function TechnologyLogo({ name, showName = false }: TechnologyLogoProps) {
  const logo = technologyLogos[name];

  return (
    <span
      className={showName ? "technology technology--labeled" : "technology"}
      data-brand={name}
      title={showName ? undefined : name}
    >
      <img
        src={logo.src}
        alt={showName ? "" : name}
        data-variant={"variant" in logo ? logo.variant : undefined}
        width="44"
        height="44"
      />
      {showName && <span>{name}</span>}
    </span>
  );
}
