import { Link } from 'react-router-dom'
import styles from './FreelancerCard.module.css'

const FreelancerCard = ({ freelancer }) => {
  const { id, name, avatar, category, skills, hourlyRate, rating, reviewCount, available } = freelancer

  return (
    <Link to={`/freelancers/${id}`} className={styles.card}>
      <div className={styles.header}>
        <img src={avatar} alt={name} className={styles.avatar} />
        <span className={`${styles.badge} ${available ? styles.badgeAvailable : styles.badgeBusy}`}>
          {available ? 'Müsait' : 'Məşğul'}
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.category}>{category}</span>

        <div className={styles.skills}>
          {skills.slice(0, 3).map((skill) => (
            <span key={skill} className={styles.skill}>{skill}</span>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.rating}>
            <span className={styles.star}>★</span>
            <span>{rating}</span>
            <span className={styles.reviews}>({reviewCount} rəy)</span>
          </div>
          <div className={styles.rate}>{hourlyRate} AZN/saat</div>
        </div>
      </div>
    </Link>
  )
}

export default FreelancerCard
