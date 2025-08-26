"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Frontend Developer",
      period: "2025 - Present",
      company: "Airbnb",
      logo: "🏠",
      description:
        "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    },
    {
      title: "Frontend Developer",
      period: "2025 - Present",
      company: "Dribbble",
      logo: "🏀",
      description:
        "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    },
    {
      title: "Frontend Developer",
      period: "2025 - Present",
      company: "Zoom",
      logo: "📹",
      description:
        "Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.",
    },
  ]

  return (
    <section className="py-20 bg-neutral-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">My Journey in Tech</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            From small gigs to real-world challenges — each experience helped me grow as a builder and problem-solver.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-neutral-950 p-8 rounded-lg border border-neutral-800 card-3d"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-primary-300">{exp.title}</h3>
                  <div className="w-8 h-8 bg-neutral-800 rounded-lg flex items-center justify-center">📅</div>
                </div>

                <div className="mb-4">
                  <p className="text-neutral-400 text-sm">{exp.period}</p>
                </div>

                <p className="text-neutral-400 leading-relaxed mb-6 text-sm">{exp.description}</p>

                <div className="flex items-center gap-3">
                  <div className="text-2xl">{exp.logo}</div>
                  <span className="font-semibold text-white">{exp.company}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4 mt-12"
          >
            <Button
              variant="outline"
              size="sm"
              className="border-neutral-700 text-neutral-400 hover:text-white bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-neutral-700 text-neutral-400 hover:text-white bg-transparent"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
