import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa'

const plans = [
  {
    id: 1,
    name: 'Basic',
    price: '₹999',
    period: '/month',
    description: 'Perfect for beginners starting their fitness journey',
    features: [
      'Gym Access (6AM - 10PM)',
      'Basic Equipment Usage',
      'Locker Room Access',
      'Free WiFi',
      '1 Free Trainer Session',
    ],
    popular: false,
  },
  {
    id: 2,
    name: 'Pro',
    price: '₹2,499',
    period: '/month',
    description: 'Our most popular plan for serious fitness enthusiasts',
    features: [
      '24/7 Gym Access',
      'All Equipment Usage',
      'Personal Locker',
      'Free Group Classes',
      '4 Personal Trainer Sessions',
      'Nutrition Consultation',
      'Sauna & Steam Access',
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'Elite',
    price: '₹4,999',
    period: '/month',
    description: 'The ultimate premium fitness experience',
    features: [
      '24/7 Priority Access',
      'Unlimited Equipment Usage',
      'Private Locker',
      'Unlimited Group Classes',
      '12 Personal Trainer Sessions',
      'Custom Nutrition Plan',
      'Sauna & Steam Access',
      'Guest Access (2/month)',
      'Spa Treatment (1/month)',
    ],
    popular: false,
  },
]

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Membership Plans
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Flexible pricing options to match your fitness goals and budget. All plans include access to our premium facilities.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-2xl overflow-hidden ${
                plan.popular
                  ? 'bg-gradient-to-b from-[#FF3B3B]/20 to-[#1A1A1A] border-2 border-[#FF3B3B]'
                  : 'bg-[#1A1A1A] border border-white/10'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-[#FF3B3B] text-center py-2">
                  <span className="text-white font-bold text-sm uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/50 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="flex items-baseline mb-8">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/50 ml-2">{plan.period}</span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF3B3B]/20 flex items-center justify-center">
                        <FaCheck className="text-[#FF3B3B] text-xs" />
                      </div>
                      <span className="text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold uppercase tracking-wider transition-all ${
                    plan.popular
                      ? 'bg-[#FF3B3B] text-white hover:shadow-[0_10px_40px_rgba(255,59,59,0.4)]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Join Now
                </motion.button>
              </div>

              {/* Glow Effect for Popular */}
              {plan.popular && (
                <div className="absolute -inset-px bg-[#FF3B3B]/20 blur-3xl -z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing