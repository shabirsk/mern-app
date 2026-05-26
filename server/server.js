const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ root route (fix error)
app.get('/', (req, res) => {
  res.send("Backend is working 🚀");
});

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// ✅ model
const User = mongoose.model('User', {
  name: String,
  email: String
});

// ✅ save data
app.post('/submit', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("Data saved to DB");
});

// ✅ get data
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ✅ FIXED PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running");
});