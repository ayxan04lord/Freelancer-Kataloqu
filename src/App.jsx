import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FreelancerDetail from './pages/FreelancerDetail'
import './App.css'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/freelancers/:id" element={<FreelancerDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
