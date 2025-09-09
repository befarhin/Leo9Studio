import { motion } from "framer-motion";

export default function Hamburger({ isOpen, toggle }) {
  return (
    <button
      onClick={toggle}
      className="flex flex-col justify-center items-center w-10 h-10 relative group"
    >
      {/* Top Line */}
      <motion.span
        initial={false}
        animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-8 h-0.5 bg-gray-800 rounded absolute group-hover:bg-blue-500"
      />
      {/* Middle Line */}
      <motion.span
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="w-8 h-0.5 bg-gray-800 rounded absolute group-hover:bg-blue-500"
      />
      {/* Bottom Line */}
      <motion.span
        initial={false}
        animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
        transition={{ duration: 0.3 }}
        className="w-8 h-0.5 bg-gray-800 rounded absolute group-hover:bg-blue-500"
      />
    </button>
  );
}
