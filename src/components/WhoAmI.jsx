import './WhoAmI.css'

const WhoAmI = ({ name, surname, age, link, linktext, firstPrice, secondPrice, category }) => {
  return (
    <div className="card">
      <h3>{name} {surname}</h3>
      <p className="card__age">Yaş: {age}</p>
      <p className="card__price">{firstPrice} — {secondPrice}</p>
      <span className="card__category">{category}</span>
      <a className="card__link" href={link} target="_blank" rel="noreferrer">{linktext}</a>
    </div>
  )
}

export default WhoAmI
