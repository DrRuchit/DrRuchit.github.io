import { motion } from "framer-motion";
import Laurel from "./Laurel.jsx";
import { Arrow, Reveal, ease } from "./motion.jsx";
import { AWARD } from "../data.js";

// The rings echo the ones behind the figure on the trophy itself.
const RINGS = [58, 72, 86, 98];

function Rings() {
  return (
    <svg className="aw-rings" viewBox="0 0 200 200" fill="none" stroke="#C9A96E" aria-hidden="true">
      {RINGS.map((r, i) => (
        <motion.circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          strokeWidth={0.55 - i * 0.08}
          initial={{ scale: 0.72, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.62 - i * 0.13 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1.9, ease, delay: 0.1 + i * 0.16 }}
        />
      ))}
    </svg>
  );
}

export default function Award() {
  return (
    <section className="section aw" id="award" aria-labelledby="award-title">
      <div className="wrap aw-grid">
        <div className="aw-stage">
          <Rings />
          <motion.figure
            className="aw-photo"
            initial={{ opacity: 0, y: 44, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 1.2, ease }}
          >
            <img src="/award-portrait.webp" alt={AWARD.portraitAlt} width="648" height="810" loading="lazy" decoding="async" />
          </motion.figure>
          <motion.figure
            className="aw-cert"
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2.5 }}
            viewport={{ once: true, margin: "0px 0px -6% 0px" }}
            transition={{ duration: 1.1, ease, delay: 0.35 }}
          >
            <img src="/award-certificate.webp" alt={AWARD.certificateAlt} width="1010" height="925" loading="lazy" decoding="async" />
          </motion.figure>
        </div>

        <div className="aw-copy">
          <Reveal className="aw-seal">
            <Laurel className="aw-laurel" delay={0.2} />
            <p className="kicker">{AWARD.kicker}</p>
          </Reveal>
          <Reveal as="h2" id="award-title" delay={0.05}>
            Shri H.M. Patel <em>Young Scientist Award</em>
          </Reveal>
          <Reveal as="p" className="official" delay={0.1}>
            {AWARD.paper}
          </Reveal>
          <Reveal as="p" className="study-body" delay={0.15}>
            {AWARD.body}
          </Reveal>

          <ol className="aw-path">
            {AWARD.path.map((p, i) => (
              <Reveal as="li" key={p.year} className={p.won ? "won" : ""} delay={0.15 + i * 0.12}>
                <span className="aw-year">{p.year}</span>
                <span>
                  <strong>{p.title}</strong>
                  <span className="aw-where">{p.where}</span>
                </span>
              </Reveal>
            ))}
          </ol>

          <Reveal className="links" delay={0.2}>
            <a className="btn btn-gold" href="#tb-audit">
              See the winning study <Arrow dir="down" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
