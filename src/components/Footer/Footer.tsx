import { PROFILE } from "../../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copy">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
        <strong>
          {PROFILE.firstName} {PROFILE.lastName}
        </strong>
      </p>
      <p>Diseñado y desarrollado con React y TypeScript</p>
    </footer>
  );
}
