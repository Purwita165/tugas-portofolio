"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function AboutSection() {
  const skills = [
    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "I build responsive, accessible, and scalable websites using modern frontend tools and best practices.",
    },
    {
      icon: "🌐",
      title: "Web Performance",
      description: "I optimize websites for speed and efficiency to ensure smooth experiences across all devices.",
    },
    {
      icon: "🧩",
      title: "Component Based UI",
      description:
        "I specialize in crafting reusable UI components that are clean, maintainable, and aligned with design systems.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "I ensure that every layout adapts beautifully to different screen sizes — from mobile to desktop.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square rounded-lg overflow-hidden bg-neutral-800 card-3d">
                <Image src="/purwita-musaffa-developer.png" alt="Purwita Musaffa working" fill className="object-cover" />
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white">About Me</h2>
              <p className="text-neutral-400 text-lg leading-relaxed">
                I turn ideas and designs into functional, accessible, and performant websites using modern frontend
                technologies.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-neutral-900 p-6 rounded-lg border border-neutral-800 card-3d"
                >
                  <div className="text-2xl mb-3">{skill.icon}</div>
                  <h3 className="text-lg font-semibold mb-3 text-primary-300">{skill.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
