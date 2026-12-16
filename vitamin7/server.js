require('dotenv').config();

const express = require('express');
const mysql = require('mysql2');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

db.connect((err) => {
    if (err) {
        console.error('MySQL connection failed:', err.message);
    } else {
        console.log('MySQL connected!');
    }
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected!'))
    .catch(err => console.error('MongoDB connection failed:', err));

// Project schema and model
const ProjectSchema = new mongoose.Schema({
    name: String,
    budget: Number
});

const ProjectModel = mongoose.model('Project', ProjectSchema);

// GET all projects
app.get('/projects', async (req, res) => {
    try {
        const projects = await ProjectModel.find({});
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// POST a new project
app.post('/projects', async (req, res) => {
    try {
        const newProject = new ProjectModel(req.body);
        await newProject.save();
        res.status(201).json(newProject);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// DELETE a project by ID
app.delete('/projects/:id', async (req, res) => {
    try {
        const deletedProject = await ProjectModel.findByIdAndDelete(req.params.id);
        if (!deletedProject) {
            return res.status(404).json({ error: 'Project not found' });
        }
        res.json({ message: 'Project deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET all employees
app.get('/employees', (req, res) => {
    db.query('SELECT * FROM employees', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// POST a new employee
app.post('/employees', (req, res) => {
    const { name, position, salary } = req.body;

    db.query(
        'INSERT INTO employees (name, position, salary) VALUES (?, ?, ?)',
        [name, position, salary],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                message: 'Employee added successfully',
                id: results.insertId
            });
        }
    );
});
// DELETE an employee by ID
app.delete('/employees/:id', (req, res) => {
    db.query(
        'DELETE FROM employees WHERE id = ?',
        [req.params.id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Employee not found' });
            }
            res.json({ message: 'Employee deleted successfully' });
        }
    );
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});