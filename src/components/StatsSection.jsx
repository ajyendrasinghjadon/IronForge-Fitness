import { motion } from "framer-motion"

const stats = [
  { number: "500+", label: "Active Members" },
  { number: "6+", label: "Years Experience" },
  { number: "15+", label: "Certified Trainers" },
  { number: "1200+", label: "Transformations" },
]

export default function StatsSection() {
  return (
    <section className="bg-neutral-950 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-10 text-center md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <h3 className="text-4xl font-extrabold text-red-600 sm:text-5xl">
                {stat.number}
              </h3>
              <p className="text-sm uppercase tracking-wider text-zinc-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}