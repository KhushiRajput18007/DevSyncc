const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id, expires = '1h') => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: expires });
};

const registerUser = async (req, res) => {
  const { full_name, username, email, password } = req.body;

  try {
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email or username already exists' });
    }

    const user = await User.create({
      full_name,
      username,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        full_name: user.full_name,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password, rememberMe } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      if (user.status === 'blocked') {
        return res.status(403).json({ message: 'Account blocked. Please contact admin.' });
      }

      res.json({
        _id: user._id,
        full_name: user.full_name,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, rememberMe ? '7d' : '1h'),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };
