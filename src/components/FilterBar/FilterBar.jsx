import styles from './FilterBar.module.css'

const CATEGORIES = ['Hamısı', 'Frontend', 'Backend', 'Dizayn', 'Mobile', 'Marketing']

const SORT_OPTIONS = [
  { value: 'rating', label: 'Reytinq' },
  { value: 'rateAsc', label: 'Qiymət: Aşağıdan yuxarı' },
  { value: 'rateDesc', label: 'Qiymət: Yuxarıdan aşağı' },
]

const FilterBar = ({ search, onSearch, category, onCategory, sortBy, onSort }) => {
  return (
    <div className={styles.bar}>
      <input
        className={styles.search}
        type="text"
        placeholder="Ad və ya bacarıq axtar..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className={styles.categories}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`${styles.catBtn} ${category === cat ? styles.catBtnActive : ''}`}
            onClick={() => onCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <select
        className={styles.sort}
        value={sortBy}
        onChange={(e) => onSort(e.target.value)}
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

export default FilterBar
