import type { i_Card } from './Card.types'

import Image from 'next/image'

function Card({ cardTitle, images, paras, isModal }: i_Card) {
  return (
    <div className={`wrapper-card ${isModal ? 'modal' : ''}`}>
      <h3 className="card-title">{cardTitle}</h3>
      <div className="wrapper-card-paras">
        {paras?.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="wrapper-card-images">
        {images?.map((image, i) => (
          <Image src={image} alt="card image" />
        ))}
      </div>
    </div>
  )
}

export default Card
