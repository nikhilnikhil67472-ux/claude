import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaAward, FaDumbbell, FaUsers, FaAppleAlt, FaCheckCircle } from 'react-icons/fa'

const About = () => {
  const [counters, setCounters] = useState({ members: 0, trainers: 0, years: 0 })

  useEffect(() => {
    const target = { members: 5000, trainers: 25, years: 10 }
    const duration = 2000
    const steps = 60
    const increment = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      setCounters({
        members: Math.floor(target.members * progress),
        trainers: Math.floor(target.trainers * progress),
        years: Math.floor(target.years * progress),
      })
      if (step >= steps) clearInterval(timer)
    }, increment)

    return () => clearInterval(timer)
  }, [])

  const features = [
    {
      icon: FaAward,
      title: 'Certified Trainers',
      desc: 'World-class certified professionals with years of experience',
    },
    {
      icon: FaDumbbell,
      title: 'Premium Equipment',
      desc: 'State-of-the-art machines from leading fitness brands',
    },
    {
      icon: FaUsers,
      title: 'Personalized Training',
      desc: 'Custom workout plans tailored to your specific goals',
    },
    {
      icon: FaAppleAlt,
      title: 'Nutrition Guidance',
      desc: 'Expert diet plans to fuel your transformation journey',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image Side */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Gym Training"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 to-transparent" />
            </div>
            {/* Floating Stats Card */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-8 -right-4 bg-[#FF3B3B] p-6 rounded-xl shadow-2xl"
            >
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-white">
                    {counters.members.toLocaleString()}+
                  </div>
                  <div className="text-white/80 text-xs uppercase">Members</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">
                    {counters.trainers}+
                  </div>
                  <div className="text-white/80 text-xs uppercase">Trainers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">
                    {counters.years}+
                  </div>
                  <div className="text-white/80 text-xs uppercase">Years</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div variants={itemVariants} className="lg:pl-8">
            <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Building Champions Since 2014
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Iron Forge Gym is more than just a fitness center—it's a sanctuary for those who refuse to settle. Founded with a vision to transform lives through fitness, we've helped thousands achieve their dream physiques and build unshakeable confidence.
            </p>
            <p className="text-white/70 text-lg mb-10 leading-relaxed">
              Our philosophy centers on holistic transformation, combining cutting-edge training methods with nutritional excellence and unwavering support. Every member is family here.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF3B3B]/50 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FF3B3B]/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="text-[#FF3B3B] text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-white/50 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About