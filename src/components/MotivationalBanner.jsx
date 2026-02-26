import { motion } from "framer-motion"
import bannerImg from "../assets/banner gym.webp" // change if your image name is different

export default function MotivationalBanner() {
  return (
    <section
      className="relative min-h-[80vh] bg-fixed bg-center bg-cover flex items-center justify-center"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-widest mb-6">
          NO EXCUSES. ONLY RESULTS.
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Your transformation starts today. Push harder. Go further.
        </p>

        <button 
        onClick={() => window.location.href = '/contact'}
        className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-md transition duration-300 transform hover:scale-105">
          Join Now
        </button>
      </motion.div>
    </section>
  )
}