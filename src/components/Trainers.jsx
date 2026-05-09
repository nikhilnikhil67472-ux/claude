import { motion } from 'framer-motion'
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa'

const trainers = [
  {
    id: 1,
    name: 'Raj Sharma',
    specialty: 'Strength & Conditioning',
    experience: '12 Years',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Priya Verma',
    specialty: 'Yoga & Mobility Expert',
    experience: '8 Years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Mike Johnson',
    specialty: 'CrossFit Specialist',
    experience: '10 Years',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Anjali Patel',
    specialty: 'Personal Trainer',
    experience: '6 Years',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
]

const Trainers = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
    <section id="trainers" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Expert Trainers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Meet Our Champions
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            World-class certified trainers dedicated to transforming your fitness journey with expertise and passion.
          </p>
        </motion.div>

        {/* Trainers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#1A1A1A] border border-white/10">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent" />

                  {/* Social Icons Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-[#0B0B0B]/60 flex items-center justify-center gap-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.2, y: -5 }}
                      className="w-10 h-10 rounded-full bg-[#FF3B3B] flex items-center justify-center text-white"
                    >
                      <FaInstagram />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.2, y: -5 }}
                      className="w-10 h-10 rounded-full bg-[#FF3B3B] flex items-center justify-center text-white"
                    >
                      <FaFacebookF />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.2, y: -5 }}
                      className="w-10 h-10 rounded-full bg-[#FF3B3B] flex items-center justify-center text-white"
                    >
                      <FaLinkedinIn />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{trainer.name}</h3>
                  <p className="text-[#FF3B3B] text-sm font-medium mb-1">{trainer.specialty}</p>
                  <p className="text-white/50 text-sm">{trainer.experience} Experience</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Trainers