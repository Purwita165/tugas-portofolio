"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const testimonials = [
  {
    name: "Pablo Stanley",
    role: "Product Manager at Finovate",
    content:
      "Working with Mr Purwita has been a fantastic experience. His attention to detail and commitment to quality are evident in every project. He consistently delivers results that exceed expectations, making him a valuable asset to any team.",
    avatar: "/pablo-stanley.png",
  },
  {
    name: "Pablo Stanley",
    role: "Product Manager at Finovate",
    content:
      "Mr Purwita's work ethic and dedication are truly inspiring. He approaches challenges with a positive attitude and consistently finds effective solutions.",
    avatar: "/pablo-stanley.png",
  },
  {
    name: "Pablo Stanley",
    role: "Product Manager at Finovate",
    content:
      "Mr Purwita has a unique ability to transform complex ideas into user-friendly designs. His contributions have significantly enhanced our projects.",
    avatar: "/pablo-stanley.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">Trusted Voices</h2>
          <p className="text-neutral-400 text-lg">
            Here's what people say about working with me — across projects, teams, and timelines.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left side - 8X metric */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-primary-300/10 border border-primary-300/20 p-8 rounded-lg"
          >
            <div className="text-6xl font-bold text-primary-300 mb-4">8X</div>
            <div className="text-xl font-semibold text-white mb-4">More users converted after redesign</div>
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">
                  ★
                </span>
              ))}
            </div>
            <p className="text-neutral-400 leading-relaxed mb-6">
              Working with Mr Purwita has been a fantastic experience. His attention to detail and commitment to quality are
              evident in every project. He consistently delivers results that exceed expectations, making him a valuable
              asset to any team.
            </p>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/pablo-stanley.png"
                  alt="Pablo Stanley"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-semibold text-white">Pablo Stanley</div>
                <div className="text-neutral-400 text-sm">Product Manager at Finovate</div>
              </div>
            </div>
          </motion.div>

          {/* Right side - 3X metric */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-neutral-900 border border-neutral-800 p-8 rounded-lg"
          >
            <div className="text-6xl font-bold text-primary-300 mb-4">3X</div>
            <div className="text-xl font-semibold text-white mb-4">Improved user engagement and sign-ups</div>
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">
                  ★
                </span>
              ))}
            </div>
            <p className="text-neutral-400 leading-relaxed">
              Mr Purwita's expertise in frontend development is remarkable. He brings creativity and innovation to the table,
              ensuring that every project is not only functional but also visually appealing.
            </p>
          </motion.div>
        </div>

        {/* Bottom testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">{testimonial.content}</p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src="/pablo-stanley.png"
                  alt="Pablo Stanley"
                  width={48}
                  height={48}
                  className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                  <div className="text-neutral-400 text-xs">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center mt-12 space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={prevTestimonial}
            className="flex items-center space-x-2 bg-transparent border-neutral-700 text-neutral-400 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={nextTestimonial}
            className="flex items-center space-x-2 bg-transparent border-neutral-700 text-neutral-400 hover:text-white"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
