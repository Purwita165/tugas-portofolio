"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"

export function SkillsSection() {
  const skills = [
    { name: "React Expert", icon: "⚛️" },
    { name: "Pixel Perfect", icon: "🎯" },
    { name: "TypeScript Proficiency", icon: "📘" },
    { name: "Clean, Maintainable Code", icon: "✨" },
    { name: "Performance Optimization", icon: "⚡" },
    { name: "Responsive Website", icon: "📱" },
    { name: "UI Design Proficiency (Figma)", icon: "🎨" },
  ]

  const tools = [
    { name: "HTML", percentage: 100, icon: "🌐" },
    { name: "CSS", percentage: 90, icon: "🎨" },
    { name: "JavaScript", percentage: 90, icon: "⚡" },
    { name: "TypeScript", percentage: 80, icon: "📘" },
    { name: "Sequelize", percentage: 80, icon: "🔷" },
    { name: "Mongo DB", percentage: 75, icon: "🍃" },
  ]

  return (
    <>
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">Not Your Typical Frontend Developer</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              I care about how it looks, how it works, and how it feels — all at once.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-3 bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800">
              {/* Header */}
              <div className="bg-neutral-800 p-4 text-center">
                <h3 className="font-semibold text-white">Skill</h3>
              </div>
              <div className="bg-primary-300 p-4 text-center">
                <h3 className="font-semibold text-white">With Me</h3>
              </div>
              <div className="bg-neutral-800 p-4 text-center">
                <h3 className="font-semibold text-white">Other</h3>
              </div>

              {/* Skills rows */}
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="contents"
                >
                  <div className="p-4 border-t border-neutral-800 text-white">{skill.name}</div>
                  <div className="p-4 border-t border-neutral-700 bg-primary-300/10 text-center">
                    <div className="w-6 h-6 bg-primary-300 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </div>
                  <div className="p-4 border-t border-neutral-800 text-center">
                    <div className="w-6 h-6 bg-neutral-600 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-neutral-400 text-sm">✗</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">Tools I Use to Build</h2>
                <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                  From code to design — here's the tech that helps me turn ideas into real products.
                </p>
                <Button className="btn-3d bg-primary-300 hover:bg-primary-200 text-white px-6 py-3">
                  📧 Send Message
                </Button>
              </div>
            </motion.div>

            <div className="space-y-6">
              {tools.map((tool, index) => (
                <ToolItem key={tool.name} tool={tool} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ToolItem({ tool, index }: { tool: { name: string; percentage: number; icon: string }; index: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / 2000, 1)
      setCount(Math.floor(progress * tool.percentage))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, tool.percentage])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="flex items-center justify-between p-4 bg-neutral-800 rounded-lg border border-neutral-700"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{tool.icon}</span>
        <span className="font-medium text-white">{tool.name}</span>
      </div>
      <span className="text-primary-300 font-bold text-lg">{count}%</span>
    </motion.div>
  )
}
