import { useState, useMemo } from 'react'
import { useFreelancers } from '../hooks/useFreelancers'
import FreelancerCard from '../components/FreelancerCard/FreelancerCard'
import FilterBar from '../components/FilterBar/FilterBar'
import styles from './Home.module.css'

const Home = () => {
  const { freelancers, loading, error } = useFreelancers()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Hamısı')
  const [sortBy, setSortBy] = useState('rating')

  const filtered = useMemo(() => {
    let result = [...freelancers]

    if (category !== 'Hamısı') {
      result = result.filter((f) => f.category === category)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.skills.some((s) => s.toLowerCase().includes(q))
      )
    }

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'rateAsc') {
      result.sort((a, b) => a.hourlyRate - b.hourlyRate)
    } else if (sortBy === 'rateDesc') {
      result.sort((a, b) => b.hourlyRate - a.hourlyRate)
    }

    return result
  }, [freelancers, search, category, sortBy])

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1>Freelancer Kataloqu</h1>
        <p>Layihəniz üçün ən uyğun mütəxəssisi tapın</p>
      </div>

      <FilterBar
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        sortBy={sortBy}
        onSort={setSortBy}
      />

      {loading && <p className={styles.state}>Yüklənir...</p>}
      {error && <p className={styles.stateError}>Xəta: {error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <p className={styles.state}>Heç bir nəticə tapılmadı.</p>
      )}

      <div className={styles.grid}>
        {filtered.map((freelancer) => (
          <FreelancerCard key={freelancer.id} freelancer={freelancer} />
        ))}
      </div>
    </main>
  )
}

export default Home
