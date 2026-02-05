import { motion } from 'framer-motion'
import { Waves, Sunset, Users, Fish } from 'lucide-react'

const features = [
  {
    icon: Waves,
    title: 'Ocean Living',
    description: 'Stay directly above the sea with panoramic water views',
  },
  {
    icon: Sunset,
    title: 'Stunning Sunsets',
    description: 'Watch breathtaking sunsets over the horizon every evening',
  },
  {
    icon: Users,
    title: 'Private Retreat',
    description: 'Book the entire resort for your group for ultimate privacy',
  },
  {
    icon: Fish,
    title: 'Fresh Seafood',
    description: 'Enjoy the freshest catch prepared by our local chef',
  },
]

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Welcome to Paradise
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Punggur Bay Kelong offers a unique escape from the hustle and bustle of city life.
            Built on traditional wooden stilts over the serene waters, our kelong resort provides
            an authentic experience where you can reconnect with nature and create lasting memories.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 mb-4">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <img
              src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
              alt="Kelong experience"
              className="rounded-xl shadow-lg w-full h-80 object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              A Unique Malaysian Experience
            </h3>
            <p className="text-gray-600 mb-4">
              Kelongs are traditional offshore structures built on wooden stilts,
              originally used by fishermen. Today, we've transformed this heritage
              into a one-of-a-kind accommodation experience.
            </p>
            <p className="text-gray-600">
              Fall asleep to the gentle sounds of waves, wake up to spectacular
              sunrises, and spend your days fishing, swimming, or simply relaxing
              in nature's embrace.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
