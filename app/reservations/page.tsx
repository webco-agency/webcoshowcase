'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Calendar, Clock, Users, Phone, Mail, ChevronLeft, ChevronRight, Check } from 'lucide-react'

const timeSlots = [
  '12:00', '12:30', '13:00', '13:30', '14:00',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
]

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8]

export default function ReservationsPage() {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedGuests, setSelectedGuests] = useState<number>(2)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  })
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [isSubmitted, setIsSubmitted] = useState(false)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    const days: (number | null)[] = []
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    return days
  }

  const isDateAvailable = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date >= today && date.getDay() !== 1 // Closed on Mondays
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  }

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
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[150px]" />
        
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.4em] uppercase text-primary mb-4">
              Reserve Your Table
            </p>
            <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">
              <span className="text-gradient">Reservations</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Join us for an unforgettable dining experience. Select your preferred date, 
              time, and party size to begin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center glass-strong p-12 rounded-lg"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Check className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-serif mb-4">Reservation Confirmed</h2>
              <p className="text-muted-foreground mb-8">
                Thank you, {formData.name}! Your reservation has been confirmed.
              </p>
              <div className="glass p-6 rounded-lg mb-8 text-left">
                <div className="grid gap-4">
                  <div className="flex items-center gap-4">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>{selectedDate && formatDate(selectedDate)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{selectedTime}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Users className="w-5 h-5 text-primary" />
                    <span>{selectedGuests} {selectedGuests === 1 ? 'Guest' : 'Guests'}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to {formData.email}
              </p>
            </motion.div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {/* Progress Steps */}
              <div className="flex items-center justify-center gap-4 mb-12">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                        step >= s
                          ? 'bg-primary text-primary-foreground'
                          : 'glass text-muted-foreground'
                      }`}
                    >
                      {s}
                    </div>
                    {s < 3 && (
                      <div
                        className={`w-16 h-px mx-2 transition-all duration-300 ${
                          step > s ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Date & Time */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-strong p-8 rounded-lg"
                >
                  <h2 className="text-2xl font-serif mb-8 text-center">Select Date & Time</h2>
                  
                  {/* Calendar */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                      <button
                        onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                        className="p-2 glass rounded-full hover:bg-primary/20 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <h3 className="text-lg font-serif">
                        {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </h3>
                      <button
                        onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                        className="p-2 glass rounded-full hover:bg-primary/20 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2 mb-2">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                        <div key={day} className="text-center text-xs text-muted-foreground py-2">
                          {day}
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-7 gap-2">
                      {getDaysInMonth(currentMonth).map((day, index) => (
                        <button
                          key={index}
                          disabled={day === null || !isDateAvailable(day)}
                          onClick={() => {
                            if (day) {
                              setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))
                            }
                          }}
                          className={`aspect-square rounded-lg text-sm transition-all duration-300 ${
                            day === null
                              ? 'invisible'
                              : !isDateAvailable(day)
                              ? 'text-muted-foreground/30 cursor-not-allowed'
                              : selectedDate?.getDate() === day &&
                                selectedDate?.getMonth() === currentMonth.getMonth()
                              ? 'bg-primary text-primary-foreground'
                              : 'glass hover:bg-primary/20'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <h3 className="text-lg font-serif mb-4">Available Times</h3>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-3 rounded-lg text-sm transition-all duration-300 ${
                              selectedTime === time
                                ? 'bg-primary text-primary-foreground'
                                : 'glass hover:bg-primary/20'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Guests */}
                  {selectedTime && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8"
                    >
                      <h3 className="text-lg font-serif mb-4">Number of Guests</h3>
                      <div className="flex gap-2 flex-wrap">
                        {guestOptions.map((num) => (
                          <button
                            key={num}
                            onClick={() => setSelectedGuests(num)}
                            className={`w-12 h-12 rounded-lg text-sm transition-all duration-300 ${
                              selectedGuests === num
                                ? 'bg-primary text-primary-foreground'
                                : 'glass hover:bg-primary/20'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Continue Button */}
                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      disabled={!selectedDate || !selectedTime}
                      className="px-8 py-3 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Contact Details */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-strong p-8 rounded-lg"
                >
                  <h2 className="text-2xl font-serif mb-8 text-center">Your Details</h2>
                  
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                          Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                          Phone
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full pl-12 pr-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none"
                            placeholder="+1 (234) 567-890"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm tracking-wider uppercase text-muted-foreground mb-2">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 glass rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary outline-none resize-none"
                        placeholder="Allergies, special occasions, seating preferences..."
                      />
                    </div>
                  </form>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-8 py-3 glass text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-card transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!formData.name || !formData.email || !formData.phone}
                      className="px-8 py-3 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                    >
                      Review
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-strong p-8 rounded-lg"
                >
                  <h2 className="text-2xl font-serif mb-8 text-center">Review Your Reservation</h2>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Reservation Details */}
                    <div className="glass p-6 rounded-lg">
                      <h3 className="text-lg font-serif mb-4 text-primary">Reservation Details</h3>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <Calendar className="w-5 h-5 text-primary shrink-0" />
                          <span>{selectedDate && formatDate(selectedDate)}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Clock className="w-5 h-5 text-primary shrink-0" />
                          <span>{selectedTime}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <Users className="w-5 h-5 text-primary shrink-0" />
                          <span>{selectedGuests} {selectedGuests === 1 ? 'Guest' : 'Guests'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="glass p-6 rounded-lg">
                      <h3 className="text-lg font-serif mb-4 text-primary">Contact Information</h3>
                      <div className="space-y-3 text-sm">
                        <p><span className="text-muted-foreground">Name:</span> {formData.name}</p>
                        <p><span className="text-muted-foreground">Email:</span> {formData.email}</p>
                        <p><span className="text-muted-foreground">Phone:</span> {formData.phone}</p>
                        {formData.specialRequests && (
                          <p><span className="text-muted-foreground">Requests:</span> {formData.specialRequests}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-4 glass rounded-lg">
                    <p className="text-sm text-muted-foreground text-center">
                      By confirming this reservation, you agree to our cancellation policy. 
                      Please arrive 10 minutes before your reservation time.
                    </p>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(2)}
                      className="px-8 py-3 glass text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-card transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="px-8 py-3 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-primary/90 transition-colors"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-lg text-center"
            >
              <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif mb-2">Call Us</h3>
              <p className="text-sm text-muted-foreground">+1 (234) 567-890</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass p-6 rounded-lg text-center"
            >
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif mb-2">Email Us</h3>
              <p className="text-sm text-muted-foreground">reservations@ember.com</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-lg text-center"
            >
              <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif mb-2">Hours</h3>
              <p className="text-sm text-muted-foreground">Tue-Sun: 12pm-10pm</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
