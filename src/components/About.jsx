import aboutImg from "../assets/ash_cas.jpg";
import { ABOUT_TEXT } from "../constants";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="border-b border-neutral-900 pb-16">
      <h1 className="my-20 text-center text-4xl font-bold">
        About <span className="text-neutral-500">Me</span>
      </h1>

      {/* Stacks on mobile, side-by-side on lg+ and vertically centered */}
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
        {/* Left: Circular avatar */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex w-full lg:w-1/2 justify-center"
        >
          <motion.img
            src={aboutImg}
            alt="Ashay Sandesh Saoji"
            className="rounded-full object-cover
                       w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 xl:w-72 xl:h-72
                       shadow-[0_0_40px_-15px_rgba(34,211,238,0.35)]"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-xl text-center lg:text-left lg:w-1/2"
        >
          <p className="text-lg leading-relaxed">{ABOUT_TEXT}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
