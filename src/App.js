import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import './App.css';

function LandingPage() {
  return (
    <div className="welcomePage">
      <h1>Welcome to PopX</h1>
      <p className="text-muted">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste dignissimos maxime nulla quod commodi id incidunt delectus eligendi magnam vero!</p>
      <div className="buttons">
        <Link to="/signup" className="create-button">Create Account</Link>
        <Link to="/login" className="login-button">Already Registered?Login</Link>
      </div>
    </div>
  );
}

function SignupPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', company: '', isAgency: 'no' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(form));
    navigate('/profile');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form">
        <h2 className="text-xl font-bold">Create your PopX Account</h2>
        <label htmlFor="name" className="text-purple">Full Name<span className="text-red">*</span></label>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <label htmlFor="phone" className="text-purple">Phone Number<span className="text-red">*</span></label>
        <input name="phone" placeholder="Phone" onChange={handleChange} required />
        <label htmlFor="email" className="text-purple">Email Address<span className="text-red">*</span></label>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <label htmlFor="password" className="text-purple">Password<span className="text-red">*</span></label>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <label htmlFor="complany-name" className="text-purple">Company name</label>
        <input name="company-name" placeholder="Company Name" onChange={handleChange} />
      </div>
      <div style={{ width: '60%', margin: 'auto' }}>
        Are you an agency?<span className="text-red">*</span>
        <p>
          <label>
            <input type="radio" name="isAgency" value="yes" onChange={handleChange} required /> Yes
          </label>
          <label >
            <input type="radio" name="isAgency" value="no" defaultChecked onChange={handleChange} required /> No
          </label>
        </p>
      </div>
      <div style={{ width: '60%', margin: 'auto' }}><button style={{ width: '92%' }}>Submit</button></div>

    </form>
  );
}

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === email && user.password === password) {
      navigate('/profile');
    } else {
      alert('Invalid credentials');
    }
  };

  return (

    <form onSubmit={handleLogin} className="form">
      <h2>Login</h2>
      <label htmlFor="email" className="text-purple">Email Address<span className="text-red">*</span></label>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor="password" className="text-purple">Password<span className="text-red">*</span></label>
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <div >
        <button style={{width:'100%'}}>Login</button>
      </div>
    </form>
  );
}

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={{ width: '60%', margin: 'auto' }}>
      <div className="profile-header">
        <img src="data:image/png;base64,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" alt="Profile" className="profile-img" />
        <div className="links">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p></div></div>
      <p>Company: {user.company}</p>
      <p>{user.isAgency === 'yes' ? 'You are an agency' : 'You are not an agency'}</p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio placeat dolorem obcaecati quod non dolorum similique consectetur quidem fuga temporibus.
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
}
