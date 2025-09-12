import { useState } from 'react';
import Details from '../Details';
import axios from 'axios';
import './index.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const onLoginSubmit = async (e) => {
    e.preventDefault();

    if (!loginData.email.includes('@')) {
      setError('Enter a valid Email');
      return;
    }

    if (loginData.password.length < 7) {
      setError('Password must be at least 7 characters');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/auth/login', loginData);

      if (response.status === 200) {
        alert('Login successful');
        
        // Store userId for notes
        localStorage.setItem("userId", response.data._id);

        setLoginData({ email: '', password: '' });
        navigate('/notes'); // <-- Change '/res' to your Notes route (maybe '/notes')
      }
    } catch (err) {
      setError('Invalid Email or Password');
    }
  };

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
            value={loginData.email}
            placeholder="Enter your email"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            className="login-password"
            value={loginData.password}
            placeholder="Enter your password"
            onChange={handleChange}
          />
          <p className="login-error">{error}</p>
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
