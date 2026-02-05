import { motion } from 'framer-motion'
import {
  Bed,
  UtensilsCrossed,
  Anchor,
  Wifi,
  Car,
  ShowerHead,
  Wind,
  Music,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const facilities = [
  {
    icon: Bed,
    title: 'Comfortable Rooms',
    description: 'Air-conditioned rooms with comfortable bedding for a good night\'s rest',
  },
  {
    icon: UtensilsCrossed,
    title: 'Full Kitchen',
    description: 'Equipped kitchen for preparing meals, BBQ facilities available',
  },
  {
    icon: Anchor,
    title: 'Fishing Platform',
    description: 'Dedicated fishing area with equipment rental available',
  },
  {
    icon: Wifi,
    title: 'WiFi Available',
    description: 'Stay connected with complimentary WiFi access',
  },
  {
    icon: Car,
    title: 'Boat Transfer',
    description: 'Scheduled boat transfers from mainland jetty included',
  },
  {
    icon: ShowerHead,
    title: 'Modern Bathrooms',
    description: 'Clean bathrooms with hot water shower facilities',
  },
  {
    icon: Wind,
    title: 'Air Conditioning',
    description: 'All rooms are fully air-conditioned for your comfort',
  },
  {
    icon: Music,
    title: 'Entertainment',
    description: 'Karaoke system and board games for evening fun',
  },
]

export function Facilities() {
  return (
    <section id="facilities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Facilities & Amenities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for a comfortable and memorable stay at our kelong resort.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600">
                      <facility.icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {facility.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
