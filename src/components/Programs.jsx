import { motion } from 'framer-motion'
import { FaFire, FaDumbbell, FaShieldAlt, FaRunning, FaSpa, FaUserTie, FaArrowRight } from 'react-icons/fa'

const programs = [
  {
    id: 1,
    icon: FaFire,
    title: 'Weight Loss',
    description: 'Intensive fat-burning programs combining HIIT, cardio, and nutrition to help you shed pounds and keep them off.',
    color: '#FF3B3B',
  },
  {
    id: 2,
    icon: FaDumbbell,
    title: 'Muscle Gain',
    description: 'Scientific strength training programs designed to build lean muscle mass and maximize gains.',
    color: '#FF6B35',
  },
  {
    id: 3,
    icon: FaShieldAlt,
    title: 'Strength Training',
    description: 'Build raw power and functional strength with progressive overload and expert guidance.',
    color: '#4ECDC4',
  },
  {
    id: 4,
    icon: FaRunning,
    title: 'CrossFit',
    description: 'High-intensity functional fitness combining weightlifting, gymnastics, and cardio for complete conditioning.',
    color: '#FFE66D',
  },
  {
    id: 5,
    icon: FaSpa,
    title: 'Yoga & Mobility',
    description: 'Improve flexibility, reduce stress, and enhance recovery with expert-led yoga and mobility sessions.',
    color: '#95E1D3',
  },
  {
    id: 6,
    icon: FaUserTie,
    title: 'Personal Training',
    description: 'One-on-one customized training with dedicated coaches for fastest results and personal attention.',
    color: '#A8E6CF',
  },
]

const Programs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="programs" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Our Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Train Like a Pro
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Choose from our diverse range of fitness programs tailored to meet every goal, from weight loss to competitive sports.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-[#1A1A1A] rounded-2xl p-8 border border-white/10 hover:border-[#FF3B3B]/50 transition-all duration-300 overflow-hidden"
            >
              {/* Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${program.color}20 0%, transparent 50%)`,
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${program.color}20` }}
                >
                  <program.icon className="text-2xl" style={{ color: program.color }} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#FF3B3B] transition-colors">
                  {program.title}
                </h3>
                <p className="text-white/60 mb-6 leading-relaxed">
                  {program.description}
                </p>

                {/* Learn More Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-[#FF3B3B] font-semibold uppercase text-sm tracking-wider"
                >
                  Learn More
                  <FaArrowRight className="text-sm" />
                </motion.button>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: program.color }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Programs