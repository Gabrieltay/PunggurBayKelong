import { useState } from 'react'
import { motion } from 'framer-motion'
import PhotoAlbum from 'react-photo-album'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Resort exterior view',
  },
  {
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Resort pool area',
  },
  {
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    width: 800,
    height: 1200,
    alt: 'Cozy bedroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Ocean view',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Beach sunset',
  },
  {
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    width: 800,
    height: 1200,
    alt: 'Fresh seafood',
  },
  {
    src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Fishing activity',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    width: 1200,
    height: 800,
    alt: 'Scenic view',
  },
]

export function Gallery() {
  const [index, setIndex] = useState(-1)

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Photo Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a visual tour of our beautiful kelong resort and imagine yourself here.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <PhotoAlbum
            photos={photos}
            layout="rows"
            targetRowHeight={250}
            onClick={({ index }) => setIndex(index)}
          />
        </motion.div>

        <Lightbox
          slides={photos}
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
        />
      </div>
    </section>
  )
}
