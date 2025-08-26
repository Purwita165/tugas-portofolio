"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-16 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-300/40 via-primary-400/20 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              rgba(20, 155, 176, 0.1) 20px,
              rgba(20, 155, 176, 0.1) 22px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 20px,
              rgba(20, 155, 176, 0.1) 20px,
              rgba(20, 155, 176, 0.1) 22px
            )`,
          }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-950 to-neutral-900" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-neutral-400 text-lg font-medium"
            >
              Hi, I'm Purwita Musaffa
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="block text-white">FRONT</span>
                <span className="block">
                  <span className="text-white italic">END</span>
                </span>
                <span className="block text-white">DEVELOPER</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-neutral-400 text-lg leading-relaxed max-w-lg"
            >
              Passionate about frontend development, I focus on crafting digital products that are visually polished,
              performance-optimized, and deliver a consistent experience across all platforms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                size="lg"
                className="btn-3d bg-primary-300 hover:bg-primary-200 text-white px-8 py-3 font-semibold"
              >
                💼 Hire Me
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Teal accent background */}
              <div className="absolute top-8 left-8 w-64 h-80 lg:w-72 lg:h-96 bg-primary-300 rounded-lg -z-10" />
              <div className="relative w-64 h-80 lg:w-72 lg:h-96 rounded-lg overflow-hidden bg-white border-4 border-neutral-800 card-3d">
                <Image src="/purwita-musaffa-headshot.png" alt="Purwita Musaffa" fill className="object-cover" priority />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="relative bg-primary-300 py-6 overflow-hidden"
      >
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: [0, -100] }}
            transition={{
              x: {
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
            className="flex items-center space-x-12 text-white font-semibold text-xl"
          >
            {/* Repeat content multiple times for seamless loop */}
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-12">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-white" />
                  </div>
                  <span>App Development</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-white" />
                  </div>
                  <span>Website Development</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-white" />
                  </div>
                  <span>Pixel Perfect</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-white" />
                  </div>
                  <span>React Expert</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
