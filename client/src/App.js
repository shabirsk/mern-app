import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// ✅ your deployed backend URL
const API = "https://mern-app-xgxd.onrender.com";

function App() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [users, setUsers] = useState([]);

  // ✅ get users
  useEffect(() => {
    axios.get(`${API}/users`)
      .then(res => setUsers(res.data));
  }, []);

  // ✅ submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(`${API}/submit`, form);
    alert("Saved");

    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  };

  return (
    <div className="container">
      <h2>🚀 User Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Enter Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button type="submit">Submit</button>
      </form>

      <div className="users">
        <h2>📋 Saved Users</h2>

        {users.map((u) => (
          <div className="card" key={u._id}>
            <strong>{u.name}</strong><br />
            <small>{u.email}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;