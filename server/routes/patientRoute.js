const express = require ('express');
const router = express.Router();
const Patient = require('../models/patientModel');


// Define a route for creating patients
router.post('/', async (req, res) => {
    try {
        // Validate request data
        if (!req.body.name || !req.body.email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        // Create a new patient
        const newPatient = new Patient({
            name: req.body.name,
            email: req.body.email,
            // Add other fields as needed
        });

        // Save the patient to the database
        await newPatient.save();

        // Respond with a success message
        res.status(201).json({ message: 'Patient created successfully' });
    } catch (error) {
        // Handle errors
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;
