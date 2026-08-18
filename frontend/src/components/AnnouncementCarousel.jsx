import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { Carousel } from 'react-responsive-carousel'

import anuncio1 from '../assets/anuncio1.jpg'
import anuncio2 from '../assets/anuncio2.jpg'
import anuncio3 from '../assets/anuncio3.jpg'
import anuncio4 from '../assets/anuncio4.jpg'
import anuncio5 from '../assets/anuncio5.jpg'

const anuncios = [
  { src: anuncio1, alt: 'Promoción 1' },
  { src: anuncio2, alt: 'Promoción 2' },
  { src: anuncio3, alt: 'Promoción 3' },
  { src: anuncio4, alt: 'Promoción 4' },
  { src: anuncio5, alt: 'Promoción 5' },
]

export default function AnnouncementCarousel() {
  return (
    <Carousel
      autoPlay
      infiniteLoop
      interval={3000}
      showArrows
      showThumbs={false}
      showStatus={false}
      className="announcement-carousel"
    >
      {anuncios.map((a) => (
        <div key={a.alt}>
          <img src={a.src} alt={a.alt} />
        </div>
      ))}
    </Carousel>
  )
}