const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// POST
router.post('/', async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        const newUser = new User({ name, email, phone });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// GET
router.get('/', async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: 'User not found.' });
        }

        res.status(200).json({ message: 'User deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});
// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body
        const userExit = await User.findOne({ email })
        if (userExit) {
            return res.status(409).json({ message: "User Already Register" })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            name, email, password: hashPassword
        })
        await newUser.save()
        res.status(201).json({ message: "User Registered Successfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})
//Login
router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    if(!email || !password){
      return res.status(400).json({message:"Email and password required"});
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Invalid Email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login Success",
      token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
