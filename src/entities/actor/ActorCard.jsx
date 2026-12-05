import { useState } from 'react'
import styles from './ActorCard.module.sass'
import noPhoto from './no-photo.webp'

const actor = {
  id: 1,
  name: 'Leonardo DiCaprio',
  biography:
    'American actor known for his roles in Titanic, Inception and The Wolf of Wall Street.',
  photo:
    'https://celebbio.org/wp-content/uploads/2022/10/leonardo-di-caprio-foto-14.jpg',
  movies: ['Titanic', 'Inception', 'The Wolf of Wall Street']
}

function ActorCard () {
  const { name, biography, photo, movies } = actor
  const [failedPhoto, setFailedPhoto] = useState(null)
  const hasPhoto = photo && failedPhoto !== photo
  return (
    <article className={styles.actorCardContainer}>
      <div className={styles.photoContainer}>
        <img
          className={styles.photo}
          src={hasPhoto ? photo : noPhoto}
          alt={name}
          onError={() => setFailedPhoto(photo)}
        />
      </div>
      <div className={styles.actorInfo}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.biography}>{biography}</p>
        <ul className={styles.movies}>
          {movies.map(movie => (
            <li key={movie} className={styles.movie}>
              {movie}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default ActorCard
