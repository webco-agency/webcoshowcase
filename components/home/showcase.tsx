'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const dishes = [
  {
    title: 'Wagyu Tenderloin',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?q=80&w=1200&auto=format&fit=crop',
    description: 'A5 Japanese wagyu, bone marrow butter, charred shallots',
  },
  {
    title: 'Seared Scallops',
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1200&auto=format&fit=crop',
    description: 'Hokkaido scallops, cauliflower purée, hazelnut crumble',
  },
  {
    title: 'Chocolate Sphere',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop',
    description: 'Valrhona chocolate, passion fruit, gold leaf',
  },
]

export function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      
      {/* Decorative Elements */}
      <motion.div
        style={{ y }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-[100px]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '20%']) }}
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/5 blur-[100px]"
      />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Signature Dishes
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light max-w-xl text-balance">
              A Symphony of <span className="text-gradient">Flavors</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/menu"
              className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Dishes Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, index) => (
            <motion.article
              key={dish.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg glass">
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  
                  {/* Floating Tag */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.2 }}
                    className="absolute top-6 left-6"
                  >
                    <span className="glass-subtle px-4 py-2 text-xs tracking-[0.2em] uppercase text-primary rounded-full">
                      {dish.category}
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="text-2xl lg:text-3xl font-serif mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                    {dish.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {dish.description}
                  </p>
                  
                  {/* Hover Line */}
                  <div className="mt-4 h-px bg-gradient-to-r from-primary/50 to-transparent w-0 group-hover:w-full transition-all duration-700" />
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
