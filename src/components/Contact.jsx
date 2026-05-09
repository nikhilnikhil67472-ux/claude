import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaFacebookF, FaYoutube, FaTwitter } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.')
  }

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone',
      details: ['+91 9318334814', '+91 9876543210'],
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['info@ironforge.gym', 'support@ironforge.gym'],
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      details: ['Iron Forge Fitness Center', '123 Fitness Street, Mumbai'],
    },
    {
      icon: FaClock,
      title: 'Hours',
      details: ['Mon-Sat: 24 Hours', 'Sunday: 6AM - 10PM'],
    },
  ]

  const socials = [
    { icon: FaInstagram, href: '#', color: '#E1306C' },
    { icon: FaFacebookF, href: '#', color: '#1877F2' },
    { icon: FaYoutube, href: '#', color: '#FF0000' },
    { icon: FaTwitter, href: '#', color: '#1DA1F2' },
  ]

  return (
    <section id="contact" className="py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#FF3B3B] uppercase tracking-wider text-sm font-semibold">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Contact Us
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Have questions? Ready to start your transformation? Reach out to us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#1A1A1A] rounded-2xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your fitness goals..."
                  rows="5"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#FF3B3B] focus:outline-none transition-colors resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#FF3B3B] text-white py-4 rounded-xl font-semibold uppercase tracking-wider hover:shadow-[0_10px_40px_rgba(255,59,59,0.4)] transition-all"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#1A1A1A] p-6 rounded-xl border border-white/10 hover:border-[#FF3B3B]/50 transition-all"
                >
                  <div className="w-12 h-12 bg-[#FF3B3B]/20 rounded-xl flex items-center justify-center mb-4">
                    <info.icon className="text-[#FF3B3B] text-xl" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{info.title}</h4>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-white/50 text-sm">
                      {detail}
                    </p>
                  ))}
                </motion.div>
              ))}
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-white/10"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.8!3d19.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAwJzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
                title="Gym Location"
              />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {socials.map((social, index) => (
                  <motion.a
                    key={social.color}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white transition-colors"
                    style={{ backgroundColor: `${social.color}20`, color: social.color }}
                  >
                    <social.icon className="text-xl" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact