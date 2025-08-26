"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import Image from "next/image"

export function FaqSection() {
  const [currentIndex, setCurrentIndex] = useState(1) // Start with middle card active

  const faqs = [
    {
      question: "Do you work on freelance or remote projects?",
      answer:
        "Yes, I work on both freelance and remote projects. I'm comfortable collaborating with teams across different time zones and have experience working with clients worldwide.",
      avatar: "/faq-avatar.png",
    },
    {
      question: "What technologies do you work with?",
      answer:
        "I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.",
      avatar: "/faq-avatar.png",
    },
    {
      question: "Can you convert Figma or Sketch designs into code?",
      answer:
        "I specialize in converting design files from Figma and Sketch into pixel-perfect, responsive code. I pay close attention to design details and ensure the final product matches the original design.",
      avatar: "/faq-avatar.png",
    },
    {
      question: "Do you collaborate with backend developers or teams?",
      answer:
        "Yes, I regularly collaborate with backend developers and cross-functional teams. I have experience integrating frontend applications with various APIs and backend services.",
      avatar: "/faq-avatar.png",
    },
    {
      question: "Are you available for full-time roles?",
      answer:
        "I'm open to discussing full-time opportunities that align with my skills and interests. Feel free to reach out to discuss potential collaborations.",
      avatar: "/faq-avatar.png",
    },
  ]

  const nextFaq = () => {
    setCurrentIndex((prev) => (prev + 1) % faqs.length)
  }

  const prevFaq = () => {
    setCurrentIndex((prev) => (prev - 1 + faqs.length) % faqs.length)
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
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Still Got Questions?</h2>
          <p className="text-neutral-400 text-lg">
            I've listed answers to questions I often get as a frontend developer.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary-300 text-neutral-950"
                    : "bg-neutral-900 text-white hover:bg-neutral-800"
                }`}
                onClick={() => setCurrentIndex(index)}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <Image
                    src={faq.avatar || "/placeholder.svg"}
                    alt="Purwita Musaffa"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <MessageCircle className="w-5 h-5 mt-1" />
                </div>

                <h3 className="font-semibold text-sm leading-tight">{faq.question}</h3>

                {index === currentIndex && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={prevFaq}
              className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors duration-200 flex items-center space-x-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <button
              onClick={nextFaq}
              className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors duration-200 flex items-center space-x-2"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
