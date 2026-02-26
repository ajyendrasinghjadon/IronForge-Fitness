import { motion } from "framer-motion"

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const form = event.target
    const name = form.name.value
    const email = form.email.value
    const message = form.message.value

    const subject = `New Contact Message from ${name}`
    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
    `

    window.location.href = `mailto:ajyendrasinghjadonnn@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="relative overflow-hidden py-24 rounded-sm">

      {/* 🔴 Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black"></div>
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-red-600/20 blur-[120px]"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-red-500/10 blur-[120px]"></div>

      <div className="relative mx-auto max-w-6xl px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h1 className="text-5xl font-extrabold text-white">
            Join <span className="text-red-500">IronForge Fitness</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Strength isn’t given. It’s forged. Start your transformation today in Jaipur.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {/* Info Card */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8 shadow-xl">
              <h2 className="text-xl font-semibold text-white">
                Gym Information
              </h2>

              <ul className="mt-6 space-y-5 text-zinc-300">
                <li className="flex gap-3">
                  <span className="text-red-500">📍</span>
                  Jaipur, Rajasthan
                </li>

                <li className="flex gap-3">
                  <span className="text-red-500">📞</span>
                  +91 98972 78469
                </li>

                <li className="flex gap-3">
                  <span className="text-red-500">✉️</span>
                  ajyendrasinghjadonnn@gmail.com
                </li>
              </ul>
            </div>

            {/* Opening Hours */}
            <div className="rounded-2xl border border-red-600/30 bg-red-600/5 p-8">
              <h3 className="text-lg font-semibold text-white">
                Opening Hours
              </h3>
              <p className="mt-4 text-zinc-300">
                Monday – Saturday
              </p>
              <p className="text-red-500 font-semibold">
                5:00 AM – 10:00 PM
              </p>
              <p className="mt-3 text-zinc-400 text-sm">
                Sunday: Closed
              </p>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919897278469"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-[#25D366] px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-green-500/40"
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* RIGHT SIDE - FORM */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative rounded-3xl border border-zinc-800 bg-zinc-900/70 backdrop-blur-xl p-10 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold text-white">
              Start Your Fitness Journey
            </h2>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">

              <input
                name="name"
                type="text"
                required
                placeholder="Your Name"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-5 py-4 text-white placeholder:text-zinc-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
              />

              <input
                name="email"
                type="email"
                required
                placeholder="Your Email"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-5 py-4 text-white placeholder:text-zinc-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
              />

              <textarea
                name="message"
                rows={4}
                required
                placeholder="Your Fitness Goals..."
                className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-5 py-4 text-white placeholder:text-zinc-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/40 hover:scale-[1.02]"
              >
                Transform Now
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}