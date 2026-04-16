'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Alexandra Chen',
    role: 'Food Critic, NY Times',
    content: 'An extraordinary dining experience that transcends the ordinary. Every course was a masterpiece of flavor and presentation.',
    rating: 5,
  },
  {
    name: 'Marcus Williams',
    role: 'Michelin Guide',
    content: 'EMBER represents the pinnacle of contemporary fine dining. Chef Rivera&apos;s innovative approach to classic techniques is remarkable.',
    rating: 5,
  },
  {
    name: 'Isabella Romano',
    role: 'Regular Guest',
    content: 'This is our celebration destination. The atmosphere, service, and cuisine combine to create unforgettable memories every visit.',
    rating: 5,
  },
]

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Ambient Effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-[120px]" />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
            Guest Experiences
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-balance">
            Words of <span className="text-gradient">Praise</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="group"
            >
              <div className="glass h-full p-8 rounded-lg relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <Quote className="w-16 h-16 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground leading-relaxed mb-8 relative z-10">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full glass-subtle flex items-center justify-center">
                    <span className="text-lg font-serif text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 via-accent/30 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Press Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 pt-16 border-t border-border"
        >
          <p className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground mb-10">
            Featured In
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20">
            {['MICHELIN', 'NYT', 'VOGUE', 'FORBES', 'EATER'].map((press, index) => (
              <motion.span
                key={press}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-lg md:text-xl tracking-[0.3em] text-muted-foreground/50 hover:text-primary transition-colors duration-300"
              >
                {press}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
