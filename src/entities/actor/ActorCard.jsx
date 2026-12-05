import styles from './ActorCard.module.sass'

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
  return (
    <article className={styles.actorCardContainer}>
      <div className={styles.photoContainer}>
        <img className={styles.photo} src={photo} alt='Leonardo DiCaprio' />
      </div>
      <div className={styles.actorInfo}>
        <p className={styles.name}>{name}</p>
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
