'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Flame, Leaf, Wine, Star } from 'lucide-react'

const features = [
  {
    icon: Flame,
    title: 'Open Flame Cooking',
    description: 'Experience the primal art of cooking over live fire, where every dish carries the essence of smoke and char.',
  },
  {
    icon: Leaf,
    title: 'Farm to Table',
    description: 'Locally sourced ingredients from partner farms, ensuring peak freshness and sustainable practices.',
  },
  {
    icon: Wine,
    title: 'Curated Pairings',
    description: 'An exceptional wine cellar featuring rare vintages, perfectly paired with each course.',
  },
  {
    icon: Star,
    title: 'Michelin Excellence',
    description: 'Recognized for culinary innovation and unwavering commitment to gastronomic perfection.',
  },
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      {/* Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
            The Experience
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-balance">
            Crafted with <span className="text-gradient">Passion</span>
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
            >
              <div className="group glass h-full p-8 rounded-lg hover:glow-amber transition-all duration-500">
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="w-14 h-14 rounded-full glass-subtle flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <motion.div
                    className="absolute inset-0 w-14 h-14 rounded-full bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-serif mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div className="mt-6 h-px w-12 bg-gradient-to-r from-primary/50 to-transparent group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
