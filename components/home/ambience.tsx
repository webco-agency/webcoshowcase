'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export function Ambience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })
  
  const y1 = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section ref={containerRef} className="relative py-32 lg:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Images */}
          <div className="relative h-[500px] lg:h-[700px]">
            {/* Main Image */}
            <motion.div
              style={{ y: y1 }}
              className="absolute top-0 left-0 w-3/4 h-[60%] z-10"
            >
              <div className="relative h-full rounded-lg overflow-hidden glass glow-amber">
                <Image
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
                  alt="Restaurant interior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
            </motion.div>

            {/* Secondary Image */}
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 right-0 w-2/3 h-[55%] z-20"
            >
              <div className="relative h-full rounded-lg overflow-hidden glass">
                <Image
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
                  alt="Chef preparing dish"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
            </motion.div>

            {/* Decorative Frame */}
            <div className="absolute top-8 left-8 right-8 bottom-8 border border-primary/20 rounded-lg pointer-events-none z-0" />
          </div>

          {/* Content */}
          <motion.div
            style={{ opacity }}
            className="lg:pl-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm tracking-[0.4em] uppercase text-primary mb-4"
            >
              The Atmosphere
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 text-balance"
            >
              Where <span className="text-gradient">Moments</span> Become Memories
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground leading-relaxed mb-8 max-w-lg"
            >
              Step into a world where contemporary elegance meets timeless warmth. Our intimate dining spaces are designed to create the perfect backdrop for life&apos;s most cherished moments.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground leading-relaxed mb-12 max-w-lg"
            >
              From the soft glow of candlelight to the curated music that fills the air, every detail has been thoughtfully considered to enhance your dining experience.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-8"
            >
              {[
                { number: '15+', label: 'Years of Excellence' },
                { number: '200+', label: 'Wine Selections' },
                { number: '50k', label: 'Happy Guests' },
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <motion.p
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-3xl lg:text-4xl font-serif text-gradient mb-2"
                  >
                    {stat.number}
                  </motion.p>
                  <p className="text-xs tracking-wider uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
