import { motion } from "framer-motion";
import { ease } from "./motion.jsx";

// A laurel wreath around a "1": seven leaves a side, mirrored about the vertical axis.
const LEAVES = [-1, 1].flatMap((side) =>
  Array.from({ length: 7 }, (_, k) => {
    const deg = 90 + side * (18 + k * 21);
    const a = (deg * Math.PI) / 180;
    return { x: 24 + 17.2 * Math.cos(a), y: 23.5 + 17.2 * Math.sin(a), rot: deg + 90 - side * 28, rx: 4.3 - 0.16 * k, k };
  })
);

export default function Laurel({ className, delay = 0 }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.rot.toFixed(1)})`}>
          <motion.ellipse
            rx={l.rx}
            ry={1.75}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: delay + l.k * 0.07 }}
          />
        </g>
      ))}
      <motion.path
        d="M20.2 18.4 L25 14.6 H26.6 V30 H29.4 V32.6 H19.8 V30 H22.9 V19.3 L20.2 20.9 Z"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease, delay: delay + 0.45 }}
      />
    </svg>
  );
}
