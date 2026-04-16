'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { Award, Users, Leaf, Heart } from 'lucide-react'

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue perfection in every dish, every service interaction, every moment.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Committed to ethical sourcing and environmentally conscious practices.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building lasting relationships with local farmers, artisans, and guests.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Every creation is infused with love and dedication to the culinary arts.',
  },
]

const timeline = [
  { year: '2010', event: 'EMBER opens its doors in Manhattan' },
  { year: '2012', event: 'First Michelin star awarded' },
  { year: '2015', event: 'Chef Rivera joins as Executive Chef' },
  { year: '2018', event: 'Second Michelin star achieved' },
  { year: '2020', event: 'Farm partnership program launched' },
  { year: '2023', event: 'Named among World\'s 50 Best Restaurants' },
]

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[70vh] overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          style={{ y }}
        >
          <Image
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2070&auto=format&fit=crop"
            alt="Chef at work"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative h-full flex items-center justify-center px-6"
        >
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm tracking-[0.4em] uppercase text-primary mb-4"
            >
              Our Story
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light"
            >
              About <span className="text-gradient">EMBER</span>
            </motion.h1>
          </div>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden glass glow-amber">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop"
                  alt="Our kitchen"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-lg glass-subtle flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-serif text-gradient">15+</p>
                  <p className="text-xs tracking-wider uppercase text-muted-foreground mt-1">Years of Excellence</p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:pl-8"
            >
              <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
                The Beginning
              </p>
              <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 text-balance">
                A Vision of <span className="text-gradient">Culinary Art</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  EMBER was born from a simple belief: that dining should be an experience 
                  that engages all senses and creates lasting memories. Founded in 2010 by 
                  visionary restaurateur Elena Castellano, our restaurant has evolved into 
                  a destination for those who appreciate the art of fine cuisine.
                </p>
                <p>
                  Our name represents the glowing heart of our philosophy — the transformative 
                  power of fire that turns raw ingredients into extraordinary culinary creations. 
                  Like an ember, we believe in the sustained warmth of hospitality and the 
                  bright spark of innovation.
                </p>
                <p>
                  Today, under the guidance of Executive Chef Marcus Rivera, EMBER continues 
                  to push boundaries while honoring the traditions that inspire us. Each dish 
                  tells a story of passion, precision, and an unwavering commitment to excellence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              What We Believe
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              Our <span className="text-gradient">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="glass h-full p-8 rounded-lg text-center hover:glow-amber transition-all duration-500">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full glass-subtle flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif mb-3 text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
                The Artisan
              </p>
              <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 text-balance">
                Meet Chef <span className="text-gradient">Marcus Rivera</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  With over two decades of experience in world-renowned kitchens, Chef Marcus 
                  Rivera brings a unique blend of classical technique and modern innovation to EMBER. 
                  His journey began in the bustling kitchens of Barcelona and has taken him through 
                  Michelin-starred establishments across Europe and Asia.
                </p>
                <p>
                  &ldquo;Cooking is storytelling,&rdquo; Chef Rivera often says. &ldquo;Each plate is a 
                  narrative of where ingredients come from, the hands that grew them, and the 
                  traditions that shaped their preparation.&rdquo;
                </p>
                <p>
                  His philosophy centers on respect — for ingredients, for tradition, and for 
                  the guests who entrust us with their dining experience. Under his leadership, 
                  EMBER has earned two Michelin stars and recognition among the world&apos;s finest 
                  restaurants.
                </p>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden glass">
                <Image
                  src="/images/chef.jpg"
                  alt="Chef Marcus Rivera"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-primary/20 rounded-lg pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Our Journey
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              The <span className="text-gradient">Timeline</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-8 pb-12 last:pb-0"
              >
                {/* Line */}
                {index !== timeline.length - 1 && (
                  <div className="absolute left-[39px] top-12 w-px h-full bg-gradient-to-b from-primary/50 to-transparent" />
                )}
                
                {/* Year Circle */}
                <div className="shrink-0 w-20 h-20 rounded-full glass flex items-center justify-center">
                  <span className="text-lg font-serif text-primary">{item.year}</span>
                </div>
                
                {/* Content */}
                <div className="glass p-6 rounded-lg flex-1">
                  <p className="text-foreground">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
