import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/image.png";
import { motion } from "framer-motion";

// Smooth left-slide + fade
const slideLeft = (delay = 0) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
});

// Smooth right-slide + fade
const slideRight = (delay = 0) => ({
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
});

const Hero = () => {
  return (
    <section className="border-b border-neutral-900 pb-12 lg:pb-16">
      {/* Wide, balanced container (equal borders) */}
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Give text more room than image; avoid wrap */}
        <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-[1.6fr_1fr]">
          {/* Text column */}
          <div className="min-w-0">
            <motion.h1
              variants={slideLeft(0)}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.6 }}
              className="font-thin tracking-tight text-5xl sm:text-6xl lg:text-8xl"
            >
              Ashay Sandesh
              <br className="hidden sm:block" />
              Saoji
            </motion.h1>

            <motion.div
              variants={slideLeft(0.15)}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.6 }}
              className="mt-5"
            >
              <span className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-4xl tracking-tight">
                Full Stack Developer
              </span>
            </motion.div>

            <motion.p
              variants={slideLeft(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.6 }}
              className="mt-6 lg:mt-8 text-lg sm:text-xl leading-relaxed font-light tracking-tight"
            >
              {HERO_CONTENT}
            </motion.p>
          </div>

          {/* Image column */}
          <div className="flex justify-center lg:justify-end">
            <motion.img
              variants={slideRight(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.6 }}
              src={profilePic}
              alt="Portrait of Ashay Sandesh Saoji"
              className="rounded-full object-cover
                         w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 xl:w-96 xl:h-96
                         ring-1 ring-cyan-400/20 shadow-[0_0_60px_-20px_rgba(34,211,238,0.35)]"
              decoding="async"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
