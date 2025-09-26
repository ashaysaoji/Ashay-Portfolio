import { CONTACT } from "../constants";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="border-b border-neutral-900 pb-24">
      {/* Section Title */}
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-12 text-center text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
      >
        Get in Touch
      </motion.h2>

      {/* Contact Info */}
      <div className="text-center space-y-6">
        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 1 }}
          className="text-lg sm:text-xl text-neutral-300"
        >
          {CONTACT.address}
        </motion.p>

        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 1 }}
          className="text-lg sm:text-xl text-neutral-300"
        >
          {CONTACT.phoneNo}
        </motion.p>

        {/* Email */}
        <motion.a
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 1 }}
          href={`mailto:${CONTACT.email}`}
          className="inline-block text-lg sm:text-xl font-medium text-pink-400 hover:text-pink-300 transition-colors border-b border-pink-400/40"
        >
          {CONTACT.email}
        </motion.a>
      </div>
    </section>
  );
};

export default Contact;
