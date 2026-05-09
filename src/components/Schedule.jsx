import { motion } from 'framer-motion'

const scheduleData = {
  Monday: {
    morning: [
      { time: '6:00 AM', class: 'Yoga Flow', trainer: 'Priya' },
      { time: '7:30 AM', class: 'HIIT Cardio', trainer: 'Raj' },
      { time: '9:00 AM', class: 'Strength Training', trainer: 'Mike' },
    ],
    evening: [
      { time: '5:00 PM', class: 'CrossFit', trainer: 'Mike' },
      { time: '6:30 PM', class: 'Zumba', trainer: 'Anjali' },
      { time: '8:00 PM', class: 'Power Lifting', trainer: 'Raj' },
    ],
  },
  Tuesday: {
    morning: [
      { time: '6:00 AM', class: 'Pilates', trainer: 'Priya' },
      { time: '7:30 AM', class: 'Muscle Building', trainer: 'Anjali' },
      { time: '9:00 AM', class: 'Boxing', trainer: 'Raj' },
    ],
    evening: [
      { time: '5:00 PM', class: 'Yoga Stretch', trainer: 'Priya' },
      { time: '6:30 PM', class: 'HIIT Blast', trainer: 'Mike' },
      { time: '8:00 PM', class: 'Body Combat', trainer: 'Raj' },
    ],
  },
  Wednesday: {
    morning: [
      { time: '6:00 AM', class: 'Morning Yoga', trainer: 'Priya' },
      { time: '7:30 AM', class: 'Functional Training', trainer: 'Mike' },
      { time: '9:00 AM', class: 'Weight Loss', trainer: 'Anjali' },
    ],
    evening: [
      { time: '5:00 PM', class: 'CrossFit', trainer: 'Mike' },
      { time: '6:30 PM', class: 'Spin Class', trainer: 'Raj' },
      { time: '8:00 PM', class: 'Calisthenics', trainer: 'Anjali' },
    ],
  },
  Thursday: {
    morning: [
      { time: '6:00 AM', class: 'Power Yoga', trainer: 'Priya' },
      { time: '7:30 AM', class: 'Strength Circuit', trainer: 'Raj' },
      { time: '9:00 AM', class: 'Mobility Flow', trainer: 'Priya' },
    ],
    evening: [
      { time: '5:00 PM', class: 'Bootcamp', trainer: 'Mike' },
      { time: '6:30 PM', class: 'TRX Training', trainer: 'Anjali' },
      { time: '8:00 PM', class: 'HIIT Cardio', trainer: 'Raj' },
    ],
  },
  Friday: {
    morning: [
      { time: '6:00 AM', class: 'Yoga Flow', trainer: 'Priya' },
      { time: '7:30 AM', class: 'Muscle Gain', trainer: 'Raj' },
      { time: '9:00 AM', class: 'Kettlebell', trainer: 'Mike' },
    ],
    evening: [
      { time: '5:00 PM', class: 'CrossFit', trainer: 'Mike' },
      { time: '6:30 PM', class: 'Dance Fitness', trainer: 'Anjali' },
      { time: '8:00 PM', class: 'Deadlift Club', trainer: 'Raj' },
    ],
  },
  Saturday: {
    morning: [
      { time: '7:00 AM', class: 'Weekend Warriors', trainer: 'All Trainers' },
      { time: '9:00 AM', class: 'Open Gym', trainer: 'Available' },
      { time: '11:00 AM', class: 'Family Fitness', trainer: 'Anjali' },
    ],
    evening: [
      { time: '4:00 PM', class: 'Sports Specific', trainer: 'Mike' },
      { time: '6:00 PM', class: 'Yoga & Meditation', trainer: 'Priya' },
    ],
  },
}

const days = Object.keys(scheduleData)

const Schedule = () => {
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
            Class Schedule
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Weekly Timetable
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Plan your week with our diverse range of classes. All sessions are included in Pro and Elite plans.
          </p>
        </motion.div>

        {/* Schedule Grid */}
        <div className="overflow-x-auto">
          <div className="min-w-[1000px]">
            {/* Day Headers */}
            <div className="grid grid-cols-6 gap-2 mb-4">
              {days.map((day) => (
                <div
                  key={day}
                  className="bg-[#FF3B3B] text-white text-center py-3 rounded-lg font-semibold"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Morning Session */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-white/50 text-sm uppercase tracking-wider mb-4 text-center">
                Morning Session (6AM - 12PM)
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {days.map((day) => (
                  <div key={day} className="space-y-2">
                    {scheduleData[day].morning.map((session, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className="bg-[#1A1A1A] p-3 rounded-lg border border-white/10 hover:border-[#FF3B3B]/50 transition-all"
                      >
                        <div className="text-[#FF3B3B] text-xs font-bold mb-1">
                          {session.time}
                        </div>
                        <div className="text-white text-sm font-medium">
                          {session.class}
                        </div>
                        <div className="text-white/40 text-xs">
                          {session.trainer}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Evening Session */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white/50 text-sm uppercase tracking-wider mb-4 text-center">
                Evening Session (5PM - 9PM)
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {days.map((day) => (
                  <div key={day} className="space-y-2">
                    {scheduleData[day].evening.map((session, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className="bg-[#1A1A1A] p-3 rounded-lg border border-white/10 hover:border-[#FF3B3B]/50 transition-all"
                      >
                        <div className="text-[#FF3B3B] text-xs font-bold mb-1">
                          {session.time}
                        </div>
                        <div className="text-white text-sm font-medium">
                          {session.class}
                        </div>
                        <div className="text-white/40 text-xs">
                          {session.trainer}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-white/40 text-sm mt-8"
        >
          * Schedule subject to change. Check our app or at the front desk for latest updates.
        </motion.p>
      </div>
    </section>
  )
}

export default Schedule