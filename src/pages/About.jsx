import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 }
}

export default function About() {
  return (
    <section className="relative space-y-24 py-20">

      {/* subtle background depth */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-zinc-950 to-black"></div>
      <div className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-red-600/10 blur-[120px] -z-10"></div>

      {/* Header */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-6 text-center md:text-left"
      >
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Forging <span className="text-red-500">Strength</span>.
          <br className="hidden sm:block" />
          Building Discipline.
        </h1>

        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-red-500 to-transparent"></div>

        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-zinc-400 md:mx-0">
          At <span className="font-semibold text-white">IronForge Fitness</span>,
          we believe fitness is more than lifting weights — it’s about building
          confidence, resilience, and a mindset that carries into every part of life.
        </p>
      </motion.div>

      {/* Mission Section */}
      <div className="grid gap-16 md:grid-cols-2 md:items-center">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-white">
            Our <span className="text-red-500">Mission</span>
          </h2>

          <p className="text-zinc-400 leading-relaxed">
            We help everyday individuals transform their bodies and mindset
            through structured training, accountability, and a results-driven approach.
          </p>

          <p className="text-zinc-500 leading-relaxed">
            No gimmicks. No shortcuts. Just hard work, intelligent programming,
            and a powerful community.
          </p>
        </motion.div>

        {/* Quote Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="relative rounded-3xl border border-zinc-800 bg-zinc-900/70 p-10 shadow-2xl backdrop-blur-xl"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/5 to-transparent"></div>

          <p className="relative text-xl font-semibold text-white">
            “Strength isn’t given.
            <span className="text-red-500"> It’s earned.</span>”
          </p>

          <p className="relative mt-6 text-zinc-400 text-sm">
            That mindset drives everything — from our training philosophy
            to the culture inside our gym.
          </p>
        </motion.div>
      </div>

      {/* Core Values */}
      <div className="space-y-12">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white"
        >
          What Sets Us <span className="text-red-500">Apart</span>
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          className="grid gap-8 md:grid-cols-3"
        >

          {[
            {
              title: "Locally Built",
              desc: "Built for the community. Driven by discipline, respect, and consistency."
            },
            {
              title: "Results Driven",
              desc: "Programs focused on measurable strength, physique, and performance growth."
            },
            {
              title: "Community Focused",
              desc: "Train with ambitious individuals who push each other beyond limits."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 shadow-lg transition-all duration-300 hover:border-red-500/40 hover:shadow-red-500/10"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-red-500 transition-colors">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/80 p-14 text-center shadow-2xl backdrop-blur-xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10"></div>

        <h2 className="relative text-3xl font-bold text-white">
          Ready to Begin Your
          <span className="text-red-500"> Transformation?</span>
        </h2>

        <p className="relative mx-auto mt-6 max-w-2xl text-zinc-400">
          Join IronForge Fitness and take the first step toward becoming stronger —
          physically and mentally.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => (window.location.href = "/contact")}
          className="relative mt-8 rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/30"
        >
          Get Started Today
        </motion.button>
      </motion.div>

    </section>
  )
}