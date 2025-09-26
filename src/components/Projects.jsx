import React, { useRef } from "react";
import { PROJECTS } from "../constants";
import { motion, useInView } from "framer-motion";

const leftVariant = {
  hidden: { opacity: 0, x: -80 },
  show:   { opacity: 1, x: 0 },
};

const rightVariant = {
  hidden: { opacity: 0, x: 80 },
  show:   { opacity: 1, x: 0 },
};

function ProjectRow({ p }) {
  // Observe the whole row so both sides sync
  const rowRef = useRef(null);
  const inView = useInView(rowRef, {
    // trigger when ~30% visible
    amount: 0.3,
    // IMPORTANT: allow re-triggering when leaving/entering
    once: false,
    // Optional: start a bit earlier/later
    margin: "0px 0px -10% 0px",
  });

  return (
    <div ref={rowRef} className="mx-auto w-full">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* Image (left) */}
        <motion.div
          variants={leftVariant}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex-shrink-0 mx-auto md:mx-0"
        >
          <img
            src={p.image}
            alt={p.title}
            className="h-28 w-28 sm:h-36 sm:w-36 lg:h-44 lg:w-44 rounded-xl object-cover shadow-[0_0_40px_-15px_rgba(34,211,238,0.35)]"
          />
        </motion.div>

        {/* Content (right) */}
        <motion.div
          variants={rightVariant}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
          className="flex-1 text-center md:text-left"
        >
          <h3 className="mb-2 text-xl font-semibold text-neutral-100">{p.title}</h3>
          <p className="mb-4 text-neutral-300 leading-relaxed">{p.description}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {p.technologies.map((t, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-full border border-neutral-700/70 px-2.5 py-1 text-xs text-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="border-b border-neutral-900/70 pb-24">
      <motion.h2
        initial={{ opacity: 0, y: -24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="my-24 text-center font-display text-5xl md:text-6xl tracking-wide"
      >
        Projects
      </motion.h2>

      {/* Center the content block */}
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="space-y-16 sm:space-y-20">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={i} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
