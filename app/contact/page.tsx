'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, Check } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[150px]" />
        
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Get in Touch
            </p>
            <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">
              <span className="text-gradient">Contact</span> Us
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We&apos;d love to hear from you. Whether you have questions about our menu, 
              want to book a private event, or just want to say hello.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {isSubmitted ? (
                <div className="glass-strong p-12 rounded-lg text-center h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif mb-4">Message Sent</h2>
                  <p className="text-muted-foreground">
                    Thank you for reaching out! We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <div className="glass-strong p-8 rounded-lg">
                  <h2 className="text-2xl font-serif mb-8">Send a Message</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                        Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-card">Select a subject</option>
                        <option value="general" className="bg-card">General Inquiry</option>
                        <option value="reservation" className="bg-card">Reservation Question</option>
                        <option value="private" className="bg-card">Private Events</option>
                        <option value="feedback" className="bg-card">Feedback</option>
                        <option value="press" className="bg-card">Press Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        required
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-primary/90 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Contact Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary mb-4" />
                  <h3 className="font-serif mb-2">Location</h3>
                  <p className="text-sm text-muted-foreground">
                    123 Culinary Avenue<br />
                    New York, NY 10001
                  </p>
                </div>
                
                <div className="glass p-6 rounded-lg">
                  <Phone className="w-6 h-6 text-primary mb-4" />
                  <h3 className="font-serif mb-2">Phone</h3>
                  <p className="text-sm text-muted-foreground">
                    +1 (234) 567-890
                  </p>
                </div>
                
                <div className="glass p-6 rounded-lg">
                  <Mail className="w-6 h-6 text-primary mb-4" />
                  <h3 className="font-serif mb-2">Email</h3>
                  <p className="text-sm text-muted-foreground">
                    hello@ember.com
                  </p>
                </div>
                
                <div className="glass p-6 rounded-lg">
                  <Clock className="w-6 h-6 text-primary mb-4" />
                  <h3 className="font-serif mb-2">Hours</h3>
                  <p className="text-sm text-muted-foreground">
                    Tue-Sun<br />
                    12pm - 10pm
                  </p>
                </div>
              </div>

              {/* Map */}
              <div className="glass rounded-lg overflow-hidden h-[300px] lg:h-[350px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1635959439641!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="EMBER Location"
                />
              </div>

              {/* Social */}
              <div className="glass p-6 rounded-lg">
                <h3 className="font-serif mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full glass-subtle flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-amber transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full glass-subtle flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-amber transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Private Events CTA */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong p-8 lg:p-12 rounded-lg max-w-4xl mx-auto text-center"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Exclusive Experiences
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">
              Host Your <span className="text-gradient">Private Event</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              From intimate celebrations to corporate gatherings, our private dining 
              spaces offer the perfect setting for your special occasions. Our dedicated 
              events team will work with you to create a bespoke experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:events@ember.com"
                className="px-8 py-4 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-primary/90 transition-colors"
              >
                Inquire Now
              </a>
              <a
                href="#"
                className="glass px-8 py-4 text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-card transition-colors"
              >
                View Spaces
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
