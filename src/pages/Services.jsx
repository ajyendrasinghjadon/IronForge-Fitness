import { motion } from "framer-motion"

const services = [
  {
    name: "Personal Training",
    description:
      "Customized workout programs designed to help you build strength, lose fat, and improve overall performance.",
  },
  {
    name: "Strength Programs",
    description:
      "Structured lifting plans focused on progressive overload, proper form, and measurable results.",
  },
  {
    name: "Premium Coaching",
    description:
      "Advanced one-on-one coaching including nutrition guidance, weekly check-ins, and accountability support.",
  },
]

export default function Services() {
  return (
    <section className="space-y-12 sm:space-y-16">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Our <span className="text-red-500">Services</span>
        </h1>

        <div className="h-1 w-20 bg-red-500 rounded-full"></div>

        <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          We provide structured training systems built for real results.
          Whether you're just starting or leveling up, we’ve got a plan for you.
        </p>
      </motion.div>

      {/* Services Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="grid gap-6 md:grid-cols-3"
      >
        {services.map((service) => (
          <motion.article
            key={service.name}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-md transition-all duration-300 hover:border-red-500 hover:shadow-red-500/20 hover:shadow-xl"
          >
            {/* Top Accent Glow */}
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-red-500/0 via-red-500 to-red-500/0 opacity-70"></div>

            <h2 className="text-lg font-semibold text-white group-hover:text-red-500 transition-colors">
              {service.name}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">
              {service.description}
            </p>

            <div className="mt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-red-500">
                Learn More →
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}