import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa'

const testimonials = [
  {
    id: 1,
    name: 'Vikram Singh',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5,
    text: 'Lost 15kg in 6 months! The trainers here are incredibly knowledgeable and supportive. The community vibe keeps me motivated every single day. Best decision I ever made.',
    transformation: '15kg Weight Loss',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5,
    text: 'As a busy entrepreneur, I needed a gym that works around my schedule. The 24/7 access and personal training have transformed my fitness completely. Highly recommend!',
    transformation: 'Muscle Gain + Energy',
  },
  {
    id: 3,
    name: 'Amit Kumar',
    role: 'Bank Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5,
    text: 'The CrossFit program changed my life. I went from being unable to run 100m to completing a full marathon. The coaches push you just right to achieve the impossible.',
    transformation: 'Marathon Ready',
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'Doctor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5,
    text: 'The yoga and mobility program helped me recover from back pain that plagued me for years. Now I feel stronger and more flexible than ever. The instructors are exceptional.',
    transformation: 'Pain-Free Living',
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay])

  const goToPrevious = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setIsAutoPlay(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            What Our Members Say
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Real transformations from real people. Join thousands of satisfied members who transformed their lives with Iron Forge.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-[#1A1A1A] rounded-2xl p-8 md:p-12 border border-white/10"
            >
              {/* Quote Icon */}
              <div className="text-[#FF3B3B]/30 text-6xl mb-6">
                <FaQuoteLeft />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <FaStar key={i} className="text-[#FFE66D] text-lg" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-white/80 text-xl md:text-2xl leading-relaxed mb-8">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Transformation Badge */}
              <div className="inline-flex items-center gap-2 bg-[#FF3B3B]/20 text-[#FF3B3B] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                {testimonials[currentIndex].transformation}
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#FF3B3B]"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-white/50 text-sm">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToPrevious}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF3B3B] transition-colors"
            >
              <FaChevronLeft />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF3B3B] transition-colors"
            >
              <FaChevronRight />
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlay(false)
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-[#FF3B3B] w-8' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials