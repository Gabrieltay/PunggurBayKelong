import { motion } from 'framer-motion'
import { Check, Users, Calendar, Info } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const inclusions = [
  'Exclusive use of entire resort',
  'Air-conditioned accommodation',
  'Boat transfer (to and from jetty)',
  'Fishing equipment rental',
  'BBQ pit and cooking facilities',
  'Basic cooking utensils',
  'WiFi access',
  'Karaoke system',
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pricing & Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, transparent pricing. Book the entire resort for your group.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="overflow-hidden">
              <div className="bg-primary-600 text-white p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Full Resort Booking</h3>
                <p className="text-primary-100">Exclusive private getaway for your group</p>
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-5xl font-bold text-gray-900">
                  RM 150
                  <span className="text-xl font-normal text-gray-600"> / person</span>
                </CardTitle>
                <CardDescription className="text-base">
                  per night (minimum booking required)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Important Notes */}
                <div className="bg-accent-50 border border-accent-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent-600" />
                        <span className="font-medium text-gray-900">
                          Minimum 10 pax required to book
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-accent-600" />
                        <span className="font-medium text-gray-900">
                          Maximum capacity: 20 pax
                        </span>
                      </div>
                      <p className="text-gray-600 mt-2">
                        The entire resort is booked exclusively for your group.
                        No other guests during your stay.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Price Examples */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Price Examples:</h4>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">10 pax (minimum):</span>
                      <span className="font-medium">RM 1,500/night</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">15 pax:</span>
                      <span className="font-medium">RM 2,250/night</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">20 pax (maximum):</span>
                      <span className="font-medium">RM 3,000/night</span>
                    </div>
                  </div>
                </div>

                {/* Inclusions */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {inclusions.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <Button size="lg" className="w-full" asChild>
                    <a href="#contact">Enquire Now</a>
                  </Button>
                  <p className="text-center text-sm text-gray-500 mt-3">
                    Contact us to check availability and make a booking
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Additional Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-center text-sm text-gray-600"
          >
            <p>
              * Prices are subject to change. Food and beverages are not included.
              <br />
              * Advance booking and deposit required to secure your dates.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
