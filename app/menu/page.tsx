'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import Image from 'next/image'

const categories = [
  { id: 'starters', name: 'Starters' },
  { id: 'mains', name: 'Main Courses' },
  { id: 'seafood', name: 'Seafood' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' },
]

const menuItems = {
  starters: [
    {
      name: 'Burrata & Heirloom Tomatoes',
      description: 'Creamy burrata, vine-ripened tomatoes, aged balsamic, micro basil',
      price: '$24',
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Tuna Tartare',
      description: 'Yellowfin tuna, avocado mousse, sesame crisp, wasabi aioli',
      price: '$28',
      image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Foie Gras Terrine',
      description: 'Duck liver, brioche toast, fig compote, port reduction',
      price: '$36',
      image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Wild Mushroom Soup',
      description: 'Forest mushroom medley, truffle cream, chive oil',
      price: '$18',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
    },
  ],
  mains: [
    {
      name: 'Wagyu Beef Tenderloin',
      description: 'A5 Japanese wagyu, bone marrow butter, roasted shallots, red wine jus',
      price: '$95',
      image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Rack of Lamb',
      description: 'Herb-crusted Colorado lamb, mint pesto, pommes purée',
      price: '$68',
      image: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Duck Breast',
      description: 'Pan-roasted duck, cherry gastrique, wild rice, baby vegetables',
      price: '$58',
      image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Truffle Risotto',
      description: 'Carnaroli rice, black truffle, aged parmesan, mascarpone',
      price: '$48',
      image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
    },
  ],
  seafood: [
    {
      name: 'Hokkaido Scallops',
      description: 'Seared diver scallops, cauliflower purée, hazelnut brown butter',
      price: '$52',
      image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Maine Lobster',
      description: 'Butter-poached tail, lobster bisque, tarragon emulsion',
      price: '$78',
      image: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Chilean Sea Bass',
      description: 'Miso-glazed sea bass, bok choy, shiitake dashi',
      price: '$62',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Oyster Selection',
      description: 'Six premium oysters, mignonette, cocktail sauce, lemon',
      price: '$38',
      image: 'https://images.unsplash.com/photo-1606731219412-0123a73a3c80?q=80&w=800&auto=format&fit=crop',
    },
  ],
  desserts: [
    {
      name: 'Chocolate Sphere',
      description: 'Valrhona dark chocolate, passion fruit, gold leaf',
      price: '$22',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Crème Brûlée',
      description: 'Madagascar vanilla, caramelized sugar, fresh berries',
      price: '$18',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Mille-Feuille',
      description: 'Caramelized puff pastry, diplomat cream, strawberries',
      price: '$20',
      image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Cheese Selection',
      description: 'Artisanal cheeses, honeycomb, quince paste, crackers',
      price: '$28',
      image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?q=80&w=800&auto=format&fit=crop',
    },
  ],
  beverages: [
    {
      name: 'Signature Cocktails',
      description: 'House-crafted spirits, fresh ingredients, artisanal presentation',
      price: '$18-24',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Wine Selection',
      description: 'Curated collection from premier vineyards worldwide',
      price: '$15-85',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Artisan Coffee',
      description: 'Single-origin espresso, specialty brewing methods',
      price: '$8-12',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Tea Service',
      description: 'Premium loose-leaf teas, traditional presentation',
      price: '$10',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop',
    },
  ],
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('starters')

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop')`,
            }}
          />
          <div className="absolute inset-0 bg-background/90" />
        </div>

        {/* Ambient Orbs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-[100px]" />

        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Our Offerings
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-6">
              The <span className="text-gradient">Menu</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              A curated collection of dishes that celebrate the finest ingredients, 
              crafted with passion and presented with artistry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-0 z-40 glass-strong py-4">
        <div className="container mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 text-sm tracking-[0.15em] uppercase whitespace-nowrap rounded-sm transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'glass text-muted-foreground hover:text-foreground'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6 lg:gap-8"
            >
              {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group"
                >
                  <div className="glass rounded-lg overflow-hidden h-full flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/50 sm:block hidden" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col justify-center flex-1">
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <h3 className="text-xl font-serif text-foreground group-hover:text-primary transition-colors duration-300">
                          {item.name}
                        </h3>
                        <span className="text-lg font-serif text-primary shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                      
                      {/* Hover Line */}
                      <div className="mt-4 h-px bg-gradient-to-r from-primary/50 to-transparent w-0 group-hover:w-full transition-all duration-700" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Chef's Note */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong p-8 lg:p-12 rounded-lg max-w-4xl mx-auto text-center"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              {"Chef's Note"}
            </p>
            <p className="text-xl lg:text-2xl font-serif text-foreground leading-relaxed mb-6">
              &ldquo;Our menu is a celebration of seasonal ingredients, sourced from local farms and 
              artisan producers. Each dish is crafted to honor the natural flavors while 
              adding our signature touch of innovation.&rdquo;
            </p>
            <p className="text-muted-foreground">
              — Chef Marcus Rivera, Executive Chef
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
