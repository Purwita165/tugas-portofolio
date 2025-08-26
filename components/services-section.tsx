"use client"

import { motion } from "framer-motion"

export function ServicesSection() {
  const services = ["App Development", "Website Development", "Pixel Perfect", "React Expert"]

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 lg:gap-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-white text-lg lg:text-xl font-medium"
            >
              {service}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
