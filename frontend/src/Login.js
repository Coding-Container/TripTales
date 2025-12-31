import {useState} from 'react'
import Cookies from 'js-cookie'

const Login = props => {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')

  const submitForm = async e => {
    e.preventDefault()

    const res = await fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({login, password}),
    })

    if (!res.ok) {
      alert('Invalid Credentials')
      return
    }

    const data = await res.json()
    Cookies.set('jwt_token', data.token, {expires: 1})

    props.history.replace('/')
  }

  return (
    <form onSubmit={submitForm}>
      <h2>Login</h2>

      <input
        placeholder="Email or Mobile"
        onChange={e => setLogin(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  )
}

export default Login
