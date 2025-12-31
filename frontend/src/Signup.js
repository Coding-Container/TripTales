import {useState} from 'react'

const Signup = props => {
  const [form, setForm] = useState({})

  const change = e => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const signup = async e => {
    e.preventDefault()

    const res = await fetch('http://localhost:5000/signup', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(form),
    })

    if (!res.ok) {
      alert('Signup Failed')
      return
    }

    alert('Signup Successful')
    props.history.replace('/login')
  }

  return (
    <form onSubmit={signup}>
      <h2>Signup</h2>

      <input name="firstname" placeholder="First Name" onChange={change} />
      <input name="lastname" placeholder="Last Name" onChange={change} />
      <input name="mobile" placeholder="Mobile" onChange={change} />
      <input name="email" placeholder="Email" onChange={change} />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={change}
      />

      <button type="submit">Signup</button>
    </form>
  )
}

export default Signup
