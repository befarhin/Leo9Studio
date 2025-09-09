import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { motion } from "framer-motion";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <motion.section
        id="services"
        className="h-screen flex items-center justify-center bg-gray-100"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-display font-bold text-gray-800">
          Our Services
        </h2>
      </motion.section>

      <motion.section
        id="about"
        className="h-screen flex items-center justify-center bg-gray-200"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-display font-bold text-gray-800">
          About Us
        </h2>
      </motion.section>

      <motion.section
        id="contact"
        className="h-screen flex items-center justify-center bg-gray-300"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-display font-bold text-gray-800">
          Contact Us
        </h2>
      </motion.section>
    </>
  );
}

export default App;
