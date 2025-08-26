"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { Facebook, Instagram, Linkedin, TwitterIcon as TikTok } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <footer className="relative bg-neutral-950 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-300/30 via-transparent to-primary-400/20" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(20, 155, 176, 0.1) 40px,
            rgba(20, 155, 176, 0.1) 42px
          )`,
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Let's <span className="text-primary-300">Build Something</span>
                <br />
                Great
              </h2>
              <p className="text-neutral-400 text-lg">
                Got an idea, a project, or just want to connect? I'm always open to new conversations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-primary-300 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-primary-300 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Message</label>
                <textarea
                  placeholder="Enter your message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-primary-300 transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-white text-neutral-950 hover:bg-neutral-100 font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                📧 Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-white font-semibold mb-2">Address</h3>
                <p className="text-neutral-400">Jakarta, Indonesia</p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Contact</h3>
                <p className="text-neutral-400">(+62) 1234567890</p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-2">Social Media</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-neutral-400 hover:text-primary-300 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-neutral-400 hover:text-primary-300 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-neutral-400 hover:text-primary-300 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-neutral-400 hover:text-primary-300 transition-colors">
                    <TikTok className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <h2 className="text-6xl lg:text-8xl font-bold text-white/10 leading-none">
                GET IN
                <br />
                TOUCH
              </h2>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
