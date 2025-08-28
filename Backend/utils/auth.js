const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config(); // Load env variables
const pool = require("../db"); // fixed path

// Hash password
const hashPassword = async (password) => {
  try {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  } catch (error) {
    throw new Error("Error hashing password");
  }
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    throw new Error("Error comparing password");
  }
};

// Generate JWT
const generateToken = (user) => {
  try {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        user_type: user.user_type,
      },
      process.env.JWT_SECRET, // from .env
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );
  } catch (error) {
    throw new Error("Error generating token");
  }
};

// Validate email
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password
const isValidPassword = (password) => {
  // At least 6 characters, must include letters and numbers
  const passwordRegex = /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d@$!%*#?&]{6,}$/;
  return passwordRegex.test(password);
};

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
  isValidEmail,
  isValidPassword,
};