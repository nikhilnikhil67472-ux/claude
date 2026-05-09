import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCalculator } from 'react-icons/fa'

const BMICalculator = () => {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [category, setCategory] = useState('')

  const calculateBMI = () => {
    if (!height || !weight) return

    const heightInMeters = height / 100
    const bmiValue = weight / (heightInMeters * heightInMeters)
    setBmi(bmiValue.toFixed(1))

    if (bmiValue < 18.5) {
      setCategory('Underweight')
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      setCategory('Normal')
    } else if (bmiValue >= 25 && bmiValue < 30) {
      setCategory('Overweight')
    } else {
      setCategory('Obese')
    }
  }

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight':
        return '#3498db'
      case 'Normal':
        return '#2ecc71'
      case 'Overweight':
        return '#f39c12'
      case 'Obese':
        return '#e74c3c'
      default:
        return '#FF3B3B'
    }
  }

  return (
    <section className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Health Tools
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            BMI Calculator
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Calculate your Body Mass Index to understand your health status and set realistic fitness goals.
          </p>
        </motion.div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-[#1A1A1A]/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            {/* Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-[#FF3B3B]/20 rounded-full flex items-center justify-center">
                <FaCalculator className="text-3xl text-[#FF3B3B]" />
              </div>
            </div>

            {/* Input Fields */}
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-white/70 text-sm mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter your height"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Enter your weight"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Calculate Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={calculateBMI}
              className="w-full bg-[#FF3B3B] text-white py-4 rounded-xl font-semibold uppercase tracking-wider hover:shadow-[0_10px_40px_rgba(255,59,59,0.4)] transition-all"
            >
              Calculate BMI
            </motion.button>

            {/* Result */}
            {bmi && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-white/5 rounded-xl text-center"
              >
                <div className="text-6xl font-bold mb-2" style={{ color: getCategoryColor() }}>
                  {bmi}
                </div>
                <div
                  className="inline-block px-4 py-2 rounded-full text-white font-semibold"
                  style={{ backgroundColor: getCategoryColor() }}
                >
                  {category}
                </div>
                <p className="text-white/50 text-sm mt-4">
                  {category === 'Normal'
                    ? 'Great! Your weight is in the healthy range.'
                    : category === 'Underweight'
                    ? 'Consider consulting a nutritionist for a healthy weight gain plan.'
                    : 'Consider joining our fitness programs to achieve a healthy weight.'}
                </p>
              </motion.div>
            )}

            {/* BMI Categories Reference */}
            <div className="mt-8 grid grid-cols-4 gap-2 text-center">
              {[
                { cat: 'Underweight', range: '<18.5', color: '#3498db' },
                { cat: 'Normal', range: '18.5-24.9', color: '#2ecc71' },
                { cat: 'Overweight', range: '25-29.9', color: '#f39c12' },
                { cat: 'Obese', range: '30+', color: '#e74c3c' },
              ].map((item) => (
                <div key={item.cat} className="p-2 bg-white/5 rounded-lg">
                  <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: item.color }} />
                  <div className="text-white/80 text-xs font-medium">{item.cat}</div>
                  <div className="text-white/40 text-xs">{item.range}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BMICalculator