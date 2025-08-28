// backend/server.js
const express = require("express");
const pool = require("./db");
const authRoutes = require("./routes/auth"); 
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= ROOT ROUTE =================
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is working",
    timestamp: new Date().toISOString(),
  });
});

// ================= USERS =================
app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ================= JOBS =================
app.get("/api/jobs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM jobs");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

app.post("/api/createjobs", async (req, res) => {
  try {
    const { title, description, company, location, salary_range, posted_by } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs (title, description, company, salary_range, location, posted_by)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, company, salary_range, location, posted_by]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create job", details: error.message });
  }
});

// ================= APPLICATIONS =================
app.get("/api/applications", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM applications");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

app.post("/api/createApplication", async (req, res) => {
  try {
    const { job_id, applicant_id, cover_letter, status, applied_at } = req.body;

    const result = await pool.query(
      `INSERT INTO applications (job_id, applicant_id, cover_letter, status, applied_at) 
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [job_id, applicant_id, cover_letter, status || "pending", applied_at || new Date()]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating job application:", error);
    res.status(500).json({ error: "Failed to create job application" });
  }
});

// ================= AUTH ROUTES =================
app.use("/api/user", authRoutes);

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
