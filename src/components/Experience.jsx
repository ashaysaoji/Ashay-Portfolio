import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section className="border-b border-neutral-900 pb-16">
      {/* Section Title */}
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-5xl lg:text-6xl font-semibold tracking-tight"
      >
        Experience
      </motion.h2>

      <div className="mx-auto max-w-6xl px-6 space-y-16">
        {EXPERIENCES.map((experience, index) => (
          <div
            key={index}
            className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-12"
          >
            {/* Year */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="lg:w-1/4"
            >
              <p className="mb-2 text-lg font-medium text-neutral-400">
                {experience.year}
              </p>
            </motion.div>

            {/* Details */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="flex-1"
            >
              <h6 className="mb-3 text-2xl font-semibold">
                {experience.role}{" "}
                <span className="text-lg text-purple-100">
                  - {experience.company}
                </span>
              </h6>
              <p className="mb-6 text-lg leading-relaxed text-neutral-300">
                {experience.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-neutral-900 px-3 py-1 text-sm md:text-base font-medium text-pink-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
