const BASE_URL = 'http://localhost:3001'

export async function getFreelancers() {
  const res = await fetch(`${BASE_URL}/freelancers`)
  if (!res.ok) throw new Error('Freelancer-lər yüklənmədi')
  return res.json()
}

export async function getFreelancerById(id) {
  const res = await fetch(`${BASE_URL}/freelancers/${id}`)
  if (!res.ok) throw new Error('Freelancer tapılmadı')
  return res.json()
}
