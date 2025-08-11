import { useState } from 'react'
import Details from '../Details'
import './index.css'

const Login = () => {
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setLoginData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onLoginSubmit = (e) => {
    e.preventDefault()

    if (!loginData.email.includes('@')) {
      setError('Enter a valid Email')
      return
    }

    if (loginData.password.length < 7) {
      setError('Password must be at least 7 characters')
      return
    }
    console.log("Login Success!", loginData)
    setError('')
    alert('Login Successful')
  }

  return (
    <div className='login-main-container'>
        <div>
            <Details />
        </div>
    <div className="login-container">
  <h1 className="login-heading">Login!</h1>
  <form className="login-form" onSubmit={onLoginSubmit}>
    <input
      type="email"
      name="email"
      className="login-email"
      placeholder="Enter your email"
      onChange={handleChange}
    />
    <input
      type="password"
      name="password"
      className="login-password"
      placeholder="Enter your password"
      onChange={handleChange}
    />
    <p className="login-error">{error}</p>
    <button type="submit" className="login-button">Login</button>
  </form>
</div>
    </div>
  )
}

export default Login
