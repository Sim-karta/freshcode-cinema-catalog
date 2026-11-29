import { useState } from 'react'
import styles from './MovieCard.module.scss'

function CardComponent () {
  const [isMarked, setIsMarked] = useState(false)

  const markHandler = () => {
    setIsMarked(prev => !prev)
  }

  return (
    <article className={styles.card}>
      <div className={styles.imgBlock}>
        <img
          className={styles.cardImg}
          src='https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/89385/94697/Mulan-double-sided-original-movie-poster-buy-now-at-starstills__05117.1601565118.jpg?c=2'
        ></img>

        <button className={styles.markBtn} onClick={markHandler}>
          {isMarked ? (
            <i className='fa-solid fa-bookmark'></i>
          ) : (
            <i className='fa-regular fa-bookmark'></i>
          )}
        </button>
      </div>

      <div className={styles.cardInfo}>
        <p className={styles.cardTitle}>Mulan</p>

        <div className={styles.infoBlock}>
          <p className={styles.genre}>Action</p>
          <p>|</p>
          <p className={styles.time}>1h 55min</p>
        </div>
      </div>
    </article>
  )
}

export default CardComponent
