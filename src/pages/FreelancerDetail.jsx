import { useParams, Link } from 'react-router-dom'
import { useFreelancerById } from '../hooks/useFreelancerById'
import styles from './FreelancerDetail.module.css'

const FreelancerDetail = () => {
  const { id } = useParams()
  const { freelancer, loading, error } = useFreelancerById(id)

  if (loading) return <p className={styles.state}>Yüklənir...</p>
  if (error) return <p className={styles.stateError}>Xəta: {error}</p>
  if (!freelancer) return null

  const {
    name, avatar, category, skills, hourlyRate,
    rating, reviewCount, location, bio, available,
  } = freelancer

  return (
    <main className={styles.main}>
      <Link to="/" className={styles.back}>← Geri</Link>

      <div className={styles.card}>
        <div className={styles.sidebar}>
          <img src={avatar} alt={name} className={styles.avatar} />
          <span className={`${styles.badge} ${available ? styles.badgeAvailable : styles.badgeBusy}`}>
            {available ? 'Müsait' : 'Məşğul'}
          </span>
          <h1 className={styles.name}>{name}</h1>
          <span className={styles.category}>{category}</span>
          <p className={styles.location}>📍 {location}</p>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>★ {rating}</span>
              <span className={styles.statLabel}>{reviewCount} rəy</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{hourlyRate} AZN</span>
              <span className={styles.statLabel}>saat başına</span>
            </div>
          </div>

          {available && (
            <button className={styles.hireBtn}>Əlaqə saxla</button>
          )}
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2>Haqqında</h2>
            <p className={styles.bio}>{bio}</p>
          </section>

          <section className={styles.section}>
            <h2>Bacarıqlar</h2>
            <div className={styles.skills}>
              {skills.map((skill) => (
                <span key={skill} className={styles.skill}>{skill}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default FreelancerDetail
