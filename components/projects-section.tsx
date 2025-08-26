"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function ProjectsSection() {
  const projects = [
    {
      title: "Portofolio 1",
      year: "2025",
      image: "/purple-portfolio-website.png",
    },
    {
      title: "Portofolio 2",
      year: "2025",
      image: "/dark-green-portfolio.png",
    },
    {
      title: "Portofolio 3",
      year: "2025",
      image: "/blue-portfolio-website.png",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">Bridging Design and Development</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            These are real projects where I implemented frontend interfaces with precision and attention to detail.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 card-3d">
                <div className="aspect-video bg-neutral-800 relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <span className="text-primary-300 font-medium">{project.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
