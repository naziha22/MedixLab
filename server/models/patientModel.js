const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name: String,
    email: String,
    // Add other fields as needed
});

const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;