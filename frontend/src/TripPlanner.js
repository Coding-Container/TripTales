import Cookies from 'js-cookie'
import {useState} from 'react'

const TripPlanner = props => {
  const [tripType, setTripType] = useState('Single')
  const [places, setPlaces] = useState('')

  const logout = () => {
    Cookies.remove('jwt_token')
    props.history.replace('/login')
  }

  const createTrip = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const res = await fetch('http://localhost:5000/trip', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: jwtToken,
      },
      body: JSON.stringify({
        tripType,
        places: places.split(','),
      }),
    })

    if (!res.ok) {
      alert('Trip Creation Failed')
      return
    }

    alert('Trip Created Successfully')
  }

  return (
    <div>
      <h1>TripTales Planner</h1>

      <select onChange={e => setTripType(e.target.value)}>
        <option>Single</option>
        <option>Multiple</option>
      </select>

      <input
        placeholder="Places (comma separated)"
        onChange={e => setPlaces(e.target.value)}
      />

      <button onClick={createTrip}>Create Trip</button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default TripPlanner
