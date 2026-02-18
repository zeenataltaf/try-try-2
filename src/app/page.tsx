"use client"

import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      
      {/* Header */}
      <header className="backdrop-blur-md bg-white/10 border-b border-white/20 py-6 px-4 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">PAIB</h1>
          <nav>
            <ul className="flex gap-6 text-sm font-medium">
              {["home","about","services","contact"].map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:text-yellow-300 transition">
                    {id.charAt(0).toUpperCase()+id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">

        {/* Hero */}
        <section id="home" className="text-center py-24">
          <motion.h2 
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-linear-to-r from-yellow-300 to-pink-300"
          >
            Build Something Beautiful
          </motion.h2>

          <motion.p 
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-lg text-white/80 mb-10"
          >
            Crafted by Mian Muhammad Asif Langrah
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3 rounded-full bg-white text-purple-700 font-semibold shadow-lg hover:shadow-xl transition"
          >
            Explore More
          </motion.button>
        </section>

        {/* About */}
        <section id="about" className="py-20">
          <motion.h2 
            className="text-3xl font-bold mb-10 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            About Us
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show">
              <p className="text-white/80 mb-4">
                We focus on modern web experiences powered by performance,
                accessibility, and beautiful design systems.
              </p>
              <p className="text-white/80">
                Our philosophy is simple — build fast, build clean, build smart.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-3">Our Values</h3>
              <ul className="space-y-2 text-white/80">
                <li>✨ Simplicity</li>
                <li>⚡ Performance</li>
                <li>🌍 Accessibility</li>
                <li>🧠 Maintainable Code</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20">
          <motion.h2 
            className="text-3xl font-bold mb-12 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Services
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {title:"Web Design",desc:"Modern UI focused on conversions"},
              {title:"Development",desc:"Fast scalable web applications"},
              {title:"Consulting",desc:"Strategy & performance optimization"}
            ].map((s,i)=>(
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                whileHover={{ y:-8 }}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl"
              >
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-white/80">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <motion.h2 
            className="text-3xl font-bold mb-10 text-center"
            initial="hidden"
            whileInView="show"
            variants={fadeUp}
          >
            Contact Us
          </motion.h2>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="max-w-xl mx-auto space-y-4 bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 shadow-xl"
            onSubmit={(e)=>{
              e.preventDefault()
              alert("Message sent successfully!")
            }}
          >
            <input required placeholder="Name" className="w-full p-3 rounded-md bg-white/20 placeholder-white/70"/>
            <input required type="email" placeholder="Email" className="w-full p-3 rounded-md bg-white/20 placeholder-white/70"/>
            <textarea required rows={4} placeholder="Message" className="w-full p-3 rounded-md bg-white/20 placeholder-white/70"/>
            <button className="w-full py-3 bg-white text-purple-700 font-semibold rounded-md hover:scale-105 transition">
              Send Message
            </button>
          </motion.form>
        </section>

      </main>

      {/* Footer */}
      <footer className="text-center py-10 text-white/70">
        © 2026 PAIB — Built with Next.js + Tailwind + Motion
      </footer>
    </div>
  )
}
