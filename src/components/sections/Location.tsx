import { motion } from 'framer-motion'
import { MapPin, Navigation, Clock, Ship } from 'lucide-react'

const directions = [
  {
    icon: Navigation,
    step: '1',
    title: 'Drive to Punggur Jetty',
    description: 'Head to Punggur Jetty in Johor. Parking available at the jetty area.',
  },
  {
    icon: Ship,
    step: '2',
    title: 'Board the Boat',
    description: 'Our boat will pick you up at the scheduled time. Journey takes approximately 15-20 minutes.',
  },
  {
    icon: MapPin,
    step: '3',
    title: 'Arrive at Paradise',
    description: 'Arrive at Punggur Bay Kelong and begin your unforgettable experience.',
  },
]

export function Location() {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How to Get Here
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Located off the coast of Johor, Malaysia. A short boat ride from the mainland.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.2!2d104.1!3d1.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMjQnMDAuMCJOIDEwNMKwMDYnMDAuMCJF!5e0!3m2!1sen!2smy!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Punggur Bay Kelong Location"
              />
            </div>
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary-600" />
                <span className="text-gray-600">~15-20 min boat ride from jetty</span>
              </div>
            </div>
          </motion.div>

          {/* Directions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900">Getting There</h3>

            <div className="space-y-6">
              {directions.map((item, index) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    {index < directions.length - 1 && (
                      <div className="w-0.5 h-12 bg-primary-200 mx-auto mt-2" />
                    )}
                  </div>
                  <div className="pt-1">
                    <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                      <item.icon className="w-4 h-4 text-primary-600" />
                      {item.title}
                    </h4>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary-50 rounded-lg p-4 mt-6">
              <h4 className="font-semibold text-primary-900 mb-2">Important Notes:</h4>
              <ul className="text-sm text-primary-800 space-y-1">
                <li>• Boat transfers are included in the booking price</li>
                <li>• Please arrive at the jetty 15 minutes before scheduled pickup</li>
                <li>• Transfer times will be coordinated upon booking confirmation</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
