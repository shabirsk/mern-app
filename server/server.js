const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config(); // ✅ ADD THIS

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection (UPDATED)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// ✅ Model
const User = mongoose.model('User', {
  name: String,
  email: String
});

// ✅ Save data
app.post('/submit', async (req, res) => {
  const user = new User(req.body);
  await user.save();

  console.log("Saved:", req.body);
  res.send("Data saved to DB");
});

// ✅ Get data
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});