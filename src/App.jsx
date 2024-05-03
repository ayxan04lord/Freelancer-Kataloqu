import React from 'react'
import './App.css'

const WhoAmI = ({ name, surname, link, age, linktext, firstPrice, secondPrice, category }) => {
  return (
    <div className='card'>
      <h3>Mənim adım {name()}, soyadım {surname()}, yaşım - {age()}</h3>
      <a href={link()}>{linktext()}</a>
      <p>{firstPrice()} - {secondPrice()}</p>
      <div>Category:{category()}</div>
    </div>
  )
}

export default function App() {
  return (
    <div>
      <WhoAmI name={()=>{return "Ayxan"}}
        surname={()=>{return "Mustafayev"}}
        age={()=>{return "19"}}
        link={()=>{return"https://youtube.com"}}
        linktext={()=>{return"Text"}}
        firstPrice={()=>{return"10 AZN"}}
        secondPrice={()=>{return"15 AZN"}}
        category={()=>{return"Ujas"}} />

      <WhoAmI name={()=>{return "Murad"}}
      surname={()=>{return "Qazimaqomedov"}}
      age={()=>{return"26"}} 
      link={()=>{return"https://instagram.com"}}
      linktext={()=>{return"Gonder"}} 
      firstPrice={()=>{return"40 AZN"}} 
      secondPrice={()=>{return"50 AZN"}}
      category={()=>{return"Komediya"}} />
    </div>
  )
}

