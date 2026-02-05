import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const contactMethods = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+60 12-345 6789',
    href: 'tel:+60123456789',
    description: 'Call us directly',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: '+60 12-345 6789',
    href: 'https://wa.me/60123456789',
    description: 'Chat with us',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'booking@punggurbaykelong.com',
    href: 'mailto:booking@punggurbaykelong.com',
    description: 'Send us an email',
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Contact & Booking
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to book your escape? Get in touch with us to check availability
            and secure your dates.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-4">
                    <method.icon size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{method.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{method.description}</p>
                  <a
                    href={method.href}
                    className="text-primary-600 hover:text-primary-700 font-medium break-all"
                  >
                    {method.value}
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Card className="max-w-xl mx-auto bg-green-50 border-green-200">
            <CardContent className="p-8">
              <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Quick Response via WhatsApp
              </h3>
              <p className="text-gray-600 mb-6">
                For the fastest response, message us on WhatsApp.
                We typically reply within a few hours.
              </p>
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700"
                asChild
              >
                <a
                  href="https://wa.me/60123456789?text=Hi,%20I'm%20interested%20in%20booking%20Punggur%20Bay%20Kelong"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Operating Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-gray-600">
            <Clock className="w-5 h-5" />
            <span>Response hours: 9:00 AM - 9:00 PM (Malaysia Time)</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
