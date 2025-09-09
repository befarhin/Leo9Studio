import { motion } from "framer-motion";
import Trusted from "./Trusted";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6">
        
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="pt-32 sm:pt-40 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6"
        >
          Crafting <span className="text-blue-400 block sm:inline">Digital Brilliance</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-base sm:text-lg md:text-2xl font-body mb-8 text-gray-200 max-w-lg sm:max-w-2xl mx-auto leading-relaxed "
        >
          We blend creativity, technology & strategy to build unforgettable experiences.
        </motion.p>

        {/* Call to Action */}
        <motion.a
          href="#services"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.1, delay: 0.3 }}
          whileHover={{ scale: 1.1, backgroundColor: "#25ebc7ff", color: "#fff" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-gradient-to-r from-blue-500 to-black-600 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-full shadow-lg cursor-pointer transition duration-300"
        >
          🚀 Explore Services
        </motion.a>
        <Trusted/>
      </div>
    </section>
  );
}

